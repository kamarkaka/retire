import type {
  RunRequest,
  PublicReferenceBundle,
  CompactPathResult,
  ReplayResult,
  PersonId,
  IncomeLedger,
  ScenarioConfig,
  AccountState,
  PropertyState,
  TerminalMemo,
  AnnualLedgerReport,
} from './types';
import { generateMarketPath } from './market';
import { makeDraws } from './rng';
import { consumption, flexMultiplier } from './consumption';
import {
  initialAccount,
  accountBalance,
  emptyIncome,
  combinedIncome,
  withdrawAccount,
  depositAccount,
  growAccount,
  rebalance,
  access,
  rmdAmount,
} from './accounts';
import {
  initialProperty,
  closingQuote,
  executeSale,
  classifyPropertySales,
  propertyCash,
  growProperty,
  type SaleRecord,
} from './property';
import {
  calculateUS,
  chinaTax,
  chinaApplies,
  applyCredit,
  filesJointly,
  grossIncome,
  chinaTaxedIncome,
} from './tax';
import {
  LEDGER_FIELDS,
  CHART_FIELDS,
  FLOAT_FIELDS,
  INT_FIELDS,
  FLAG_FIELDS,
  LI,
  FI,
  II,
  BI,
} from './layout';
import { cleanResidual, NUMERICAL_ZERO, SimulationError } from './errors';

export const YEAR_PHASES = [
  'start',
  'property strategies',
  'rent RMD',
  'consumption',
  'funding living needs',
  'returns',
  'rebalance',
  'compute income taxes',
  'pay income taxes',
  'end-of-horizon and ledger',
];
export interface DetailedYear {
  year: number;
  report: AnnualLedgerReport;
  medical_detail: {
    base_cny: number;
    shock_cny: number;
    late_life_care_cny: number;
  };
  investment_gain: Record<'us_stocks' | 'us_bonds' | 'usd_cash', number>;
  investment_taxable: Record<'us_stocks' | 'us_bonds' | 'usd_cash', number>;
  investment_opening: Record<'us_stocks' | 'us_bonds' | 'usd_cash', number>;
  phases: readonly string[];
  income: Record<PersonId, IncomeLedger>;
  accounts: AccountState[];
  properties: PropertyState[];
  sales: SaleRecord[];
  terminal?: TerminalMemo;
  tax_detail: Record<string, unknown>;
  capital_loss_carryforward: Record<PersonId, number>;
}
export type DetailedReplay = Omit<ReplayResult, 'years'> & {
  years: DetailedYear[];
};
function createBuffers() {
  return {
    floats: new Float64Array(FLOAT_FIELDS.length).fill(NaN),
    integers: new Int32Array(INT_FIELDS.length).fill(-1),
    flags: new Uint8Array(FLAG_FIELDS.length),
  };
}

function runPath(
  request: RunRequest,
  refs: PublicReferenceBundle,
  pathId: number,
  trace: boolean,
  controlledMarket?: import('./types').MarketPath,
) {
  const s = request.scenario as ScenarioConfig,
    T = request.manifest.horizon,
    tables = request.effective_tax_tables,
    market = controlledMarket ?? generateMarketPath(s, refs, pathId),
    draws = makeDraws(s, pathId, T);
  const ledger = new Float64Array(T * LEDGER_FIELDS.length).fill(NaN),
    charts = new Float32Array(T * CHART_FIELDS.length).fill(NaN),
    summary = createBuffers(),
    years: DetailedYear[] = [];
  const twoPeople = s.people.B !== undefined;
  const accounts = s.accounts.map((a) => initialAccount(a, twoPeople)),
    properties = s.properties.map(initialProperty);
  const capitalLoss = { A: 0, B: 0 };
  let priorReturn = NaN,
    firstDepletion = -1,
    activeYears = 0,
    quotaYears = 0,
    returnYears = 0,
    growthFactor = 1,
    incomeTaxCashReal = 0,
    incomeTaxCashUsdReal = 0,
    at85Cny = NaN,
    at85Usd = NaN,
    unpaidUsd = 0,
    unpaidCny = 0,
    terminal: TerminalMemo | undefined,
    stop: ReplayResult['stop'] | undefined;
  // Surplus cash and sale proceeds always land in Non-retirement liquid
  // assets, index 0.
  const surplusIndex = 0;
  // Accounts of one type (both people's pre-tax savings, say) are drawn
  // together, in proportion to their accessible balances.
  const typeGroups: number[][] = [],
    open = new Uint8Array(s.accounts.length);
  s.accounts.forEach((a, i) => {
    const group = typeGroups.at(-1);
    if (group && s.accounts[group[0]].type === a.type) group.push(i);
    else typeGroups.push([i]);
  });
  const valueWealth = (fx: number) => {
    // All fixed accounts are USD denominated.
    const usd = accounts.reduce((n, a) => n + accountBalance(a), 0);
    const equity = properties
      .filter((p) => p.held)
      .reduce((n, p) => n + p.value - p.mortgage_balance, 0);
    return { usd, equity, net: (usd + equity) * fx };
  };
  const suspended = (id: PersonId) =>
    properties
      .filter((p) => p.held)
      .reduce((n, p) => n + p.owners[id].suspended_loss, 0);
  const updatePassive = (id: PersonId, value: number) => {
    const owned = properties.filter((p) => p.held && p.owners[id].share > 0);
    owned.forEach((p) => (p.owners[id].suspended_loss = 0));
    if (owned.length) owned[0].owners[id].suspended_loss = value;
  };
  // A joint return pools suspended rental losses; the pool stays with A's
  // first held property, or B's when A holds none.
  const updateJointPassive = (value: number) => {
    const holder: PersonId = properties.some(
      (p) => p.held && p.owners.A.share > 0,
    )
      ? 'A'
      : 'B';
    updatePassive(holder === 'A' ? 'B' : 'A', 0);
    updatePassive(holder, value);
  };
  function finish(
    t: number,
    wealth: ReturnType<typeof valueWealth>,
    reason: ReplayResult['stop']['reason'],
  ) {
    const boundary = t + 1,
      year = s.simulation.start_year + Math.max(0, t);
    const incomeDue = unpaidCny + unpaidUsd * market.fx[boundary],
      signed = cleanResidual(wealth.net - incomeDue);
    terminal = {
      year,
      assets_cny: wealth.net,
      income_due_cny: incomeDue,
      signed_net_cny: signed,
      net_to_heirs_cny: Math.max(0, signed),
    };
    stop = {
      reason,
      year,
      year_index: t,
      net_worth_cny: cleanResidual(wealth.net),
    };
    const nominalReal = wealth.net / market.home_index[boundary];
    const cn = market.home_index[boundary];
    const usd = market.usd_index[boundary],
      fxB = market.fx[boundary],
      toUsdReal = (cny: number) => cny / fxB / usd;
    const values = {
      terminal_net_worth_cny_real: nominalReal,
      terminal_net_worth_usd_real: toUsdReal(wealth.net),
      net_worth_at_A85_cny_real: at85Cny,
      net_worth_at_A85_usd_real: at85Usd,
      terminal_income_due_cny_real: terminal!.income_due_cny / cn,
      terminal_income_due_usd_real: toUsdReal(terminal!.income_due_cny),
      terminal_signed_net_cny_real: terminal!.signed_net_cny / cn,
      terminal_net_heirs_cny_real: terminal!.net_to_heirs_cny / cn,
      terminal_net_heirs_usd_real: toUsdReal(terminal!.net_to_heirs_cny),
      lifetime_income_tax_cash_cny_real: incomeTaxCashReal,
      lifetime_income_tax_cash_usd_real: incomeTaxCashUsdReal,
      portfolio_growth_factor: growthFactor,
      terminal_fx: fxB,
      terminal_home_index: cn,
      terminal_usd_index: usd,
    };
    for (const [key, value] of Object.entries(values))
      summary.floats[FI[key]] = value;
    const integers = {
      first_depletion_t: firstDepletion,
      terminal_t: t,
      active_years: activeYears,
      fx_quota_years: quotaYears,
      portfolio_return_years: returnYears,
    };
    for (const [key, value] of Object.entries(integers))
      summary.integers[II[key]] = value;
    summary.flags[BI.depleted] = Number(firstDepletion >= 0);
  }

  const initialWealth = valueWealth(market.fx[0]);
  if (cleanResidual(initialWealth.net) <= 0) {
    firstDepletion = 0;
    summary.floats[FI.initial_included_recurring_cny] =
      s.budget.annual * (s.people.domicile === 'US' ? market.fx[0] : 1);
    summary.floats[FI.initial_health_cny] =
      s.budget.included_health *
      (s.people.domicile === 'US' ? market.fx[0] : 1);
    finish(-1, initialWealth, 'net_assets_nonpositive');
  }

  for (let t = 0; t < T && !terminal; t++) {
    // 1. Everyone remains alive through the inclusive planning horizon.
    const openingWealth = trace ? valueWealth(market.fx[t]) : undefined;
    const members = (['A', 'B'] as const).filter(
      (id) => id === 'A' || s.people.B !== undefined,
    );
    const year = s.simulation.start_year + t,
      income = { A: emptyIncome(), B: emptyIncome() },
      sales: SaleRecord[] = [],
      taxDetail: Record<string, unknown> = {};
    activeYears++;
    let cashUsd = 0,
      withdrawUsd = 0,
      convertUsd = 0,
      forced = false,
      saleFailed = false,
      shortfall = 0;
    const billUs: Record<PersonId, number> = { A: 0, B: 0 },
      billCn: Record<PersonId, number> = { A: 0, B: 0 };
    const usdForCny = market.fx[t] * (1 - s.market.fx_spread);
    const depositUsd = (amount: number, index = surplusIndex) =>
      depositAccount(s.accounts[index], accounts[index], amount);
    const availableUsd = () =>
      accounts.reduce(
        (n, a, i) =>
          n + (access(s.accounts[i], a, s, year) ? accountBalance(a) : 0),
        cashUsd,
      );
    let fund: (
      usd: number,
      cny: number,
      allowSale?: boolean,
    ) => { usd: number; cny: number; shortUsd: number; shortCny: number };
    function trySale(i: number, isForced: boolean): boolean {
      const p = s.properties[i],
        state = properties[i];
      if (!state.held) return false;
      const quote = closingQuote(p, state);
      if (quote.contribution > availableUsd() + NUMERICAL_ZERO) {
        saleFailed = true;
        return false;
      }
      if (quote.contribution > 0) {
        const paid = fund(quote.contribution, 0, false);
        if (paid.shortUsd > NUMERICAL_ZERO)
          throw new SimulationError({
            code: 'CLOSING_BALANCE',
            message: 'Feasible closing funding did not reconcile',
            path_id: pathId,
            year,
          });
      }
      const record = executeSale(p, state, market.fx[t]);
      sales.push(...record);
      for (const id of ['A', 'B'] as const) {
        income[id].passive_released += state.owners[id].suspended_loss;
        state.owners[id].suspended_loss = 0;
      }
      if (quote.cash > 0) depositUsd(quote.cash);
      forced ||= isForced;
      return true;
    }
    fund = (requestedUsd, requestedCny, allowSale = true) => {
      let needUsd = Math.max(0, requestedUsd),
        needCny = Math.max(0, requestedCny);
      const useUsd = (amount: number) => {
        let use = Math.min(needUsd, amount);
        needUsd -= use;
        amount -= use;
        const conversion = Math.min(amount, needCny / usdForCny);
        needCny -= conversion * usdForCny;
        convertUsd += conversion;
        return use + conversion;
      };
      const cashUsed = useUsd(cashUsd);
      cashUsd = cleanResidual(cashUsd - cashUsed);
      const drawAccounts = () => {
        for (const group of typeGroups) {
          if (needUsd <= NUMERICAL_ZERO && needCny <= NUMERICAL_ZERO) break;
          let total = 0,
            last = -1;
          for (const k of group) {
            open[k] = Number(access(s.accounts[k], accounts[k], s, year));
            if (open[k]) {
              total += accountBalance(accounts[k]);
              last = k;
            }
          }
          const take = Math.min(needUsd + needCny / usdForCny, total);
          if (!(take > 0)) continue;
          let left = take;
          for (const k of group) {
            if (!open[k]) continue;
            // The last open account takes the remainder so the group sums
            // exactly; drawing one account leaves the others' balances alone.
            const amount = withdrawAccount(
              s.accounts[k],
              accounts[k],
              k === last ? left : take * (accountBalance(accounts[k]) / total),
              s,
              year,
              income,
            );
            left -= amount;
            withdrawUsd += amount;
            useUsd(amount);
          }
        }
      };
      drawAccounts();
      if (
        allowSale &&
        s.withdrawals.last_resort_property_sale &&
        (needUsd > NUMERICAL_ZERO || needCny > NUMERICAL_ZERO)
      )
        for (let i = 0; i < properties.length; i++) {
          if (trySale(i, true)) drawAccounts();
          if (needUsd <= NUMERICAL_ZERO && needCny <= NUMERICAL_ZERO) break;
        }
      needUsd = Math.max(0, cleanResidual(needUsd));
      needCny = Math.max(0, cleanResidual(needCny));
      return {
        usd: requestedUsd - needUsd,
        cny: requestedCny - needCny,
        shortUsd: needUsd,
        shortCny: needCny,
      };
    };
    // 2. Whole-property strategies use opening values and actual feasible closing cash.
    for (let i = 0; i < properties.length; i++)
      if (properties[i].held) {
        const p = s.properties[i];
        if (p.strategy === 'sell_year' && year >= p.sell_year)
          trySale(i, false);
      }
    // 3. Rent, RMD and pension cash; no need is deducted yet.
    let rent = 0,
      rmd = 0,
      pension = 0;
    for (const id of ['A', 'B'] as const) {
      const person = s.people[id];
      if (!person) continue;
      const cfg = person.pension,
        age = year - person.birth_year;
      if (cfg && cfg.annual > 0 && age >= cfg.start_age) {
        const amount = cfg.annual * (cfg.cola ? market.usd_index[t] : 1);
        pension += amount;
        income[id].pension += amount;
      }
    }
    for (let i = 0; i < properties.length; i++)
      if (properties[i].held) {
        const cash = propertyCash(
          s.properties[i],
          properties[i],
          t,
          market.usd_index[t],
          tables.us.depreciation_years,
          income,
        );
        rent += cash.cash_flow;
      }
    for (let i = 0; i < accounts.length; i++)
      if (s.accounts[i].type === 'pre_tax') {
        // Each pre-tax account follows its owner's RMD schedule.
        const balance = accounts[i].prior_year_end_balance,
          amount = (['A', 'B'] as const).reduce((n, id) => {
            const person = s.people[id];
            if (!person || !(accounts[i].shares[id] > 0)) return n;
            const age = year - person.birth_year;
            return (
              n +
              rmdAmount(
                balance * accounts[i].shares[id],
                age,
                person.birth_year,
                tables,
              )
            );
          }, 0);
        const actual = withdrawAccount(
          s.accounts[i],
          accounts[i],
          amount,
          s,
          year,
          income,
        );
        rmd += actual;
        withdrawUsd += actual;
      }
    cashUsd = rent + rmd + pension;
    const propertyCashNeed = Math.max(0, -cashUsd);
    cashUsd = Math.max(0, cashUsd);
    // 4. Requested consumption and separately reported budget scope.
    const spendMult = s.budget.flex_enabled
      ? flexMultiplier(
          priorReturn,
          draws.spend_flex[t],
          s.budget.flex_cut,
          s.budget.flex_raise,
        )
      : 1;
    const cost = consumption(s, t, market, draws, pathId, spendMult);
    if (t === 0) {
      const usd = s.people.domicile === 'US';
      summary.floats[FI.initial_included_recurring_cny] =
        cost.included * (usd ? market.fx[0] : 1);
      summary.floats[FI.initial_health_cny] =
        cost.health * (usd ? market.fx[0] : 1);
    }
    // 5. Fund living needs; any tax shortfall below adds to the same funding check.
    const funded = fund(cost.usd_total + propertyCashNeed, cost.cny_total);
    shortfall += funded.shortUsd * market.fx[t] + funded.shortCny;
    shortfall = cleanResidual(shortfall);
    if (shortfall > 0 && firstDepletion < 0) firstDepletion = t;
    if (cashUsd > NUMERICAL_ZERO) {
      depositUsd(cashUsd);
      cashUsd = 0;
    }
    // 6. Grow only the remaining investments and retained properties.
    let invested = 0,
      growth = 0,
      reportInvested = 0,
      reportGrowth = 0;
    const reportGains = { us_stocks: 0, us_bonds: 0, usd_cash: 0 },
      reportTaxable = { us_stocks: 0, us_bonds: 0, usd_cash: 0 },
      reportOpening = { us_stocks: 0, us_bonds: 0, usd_cash: 0 };
    for (let i = 0; i < accounts.length; i++) {
      const r = growAccount(s.accounts[i], accounts[i], s, t, market, income);
      invested += r.opening;
      growth += r.growth;
      if (trace) {
        reportInvested += r.opening;
        reportGrowth += r.growth;
        for (const key of ['us_stocks', 'us_bonds', 'usd_cash'] as const) {
          reportGains[key] += r.byAsset[key];
          reportTaxable[key] += r.taxable[key];
          reportOpening[key] += r.openingByAsset[key];
        }
      }
    }
    priorReturn = invested > 0 ? growth / invested : NaN;
    if (Number.isFinite(priorReturn)) {
      growthFactor *= 1 + priorReturn;
      returnYears++;
    }
    for (let i = 0; i < properties.length; i++)
      if (properties[i].held)
        growProperty(
          s.properties[i],
          properties[i],
          t,
          market,
          pathId,
          s.simulation.start_year,
        );
    // 7. Taxable rebalancing is a real sale journal.
    for (let i = 0; i < accounts.length; i++)
      rebalance(s.accounts[i], accounts[i], income);
    classifyPropertySales(sales, income);
    // 8-9. Compute current-year taxes and pay them the same year. Paying can itself
    // create taxable withdrawals, so iterate to a fixpoint (bounded passes, $1 stop).
    {
      const paidUs: Record<PersonId, number> = { A: 0, B: 0 },
        paidCn: Record<PersonId, number> = { A: 0, B: 0 };
      const priorUs = unpaidUsd,
        priorCn = unpaidCny;
      unpaidUsd = 0;
      unpaidCny = 0;
      const payUsd = (amount: number) => {
        if (amount <= NUMERICAL_ZERO) return 0;
        const paid = fund(amount, 0);
        shortfall += paid.shortUsd * market.fx[t];
        const real = (paid.usd * market.fx[t]) / market.home_index[t];
        incomeTaxCashReal += real;
        incomeTaxCashUsdReal += paid.usd / market.usd_index[t];
        return paid.usd;
      };
      const payCny = (amount: number) => {
        if (amount <= NUMERICAL_ZERO) return 0;
        const paid = fund(0, amount);
        shortfall += paid.shortCny;
        incomeTaxCashReal += paid.cny / market.home_index[t];
        incomeTaxCashUsdReal += paid.cny / market.fx[t] / market.usd_index[t];
        return paid.cny;
      };
      // A joint return is filed under A and pools both people's income,
      // capital-loss carryforward and suspended rental losses.
      const joint = filesJointly(s),
        filer = (id: PersonId): PersonId => (joint ? 'A' : id);
      const usTax = (id: PersonId) =>
        joint
          ? calculateUS(
              true,
              'mfj',
              market.usd_index[t],
              combinedIncome(income.A, income.B),
              capitalLoss.A,
              suspended('A') + suspended('B'),
              tables,
            )
          : calculateUS(
              s.people[id]!.us_income_tax_status === 'resident',
              s.people.B ? 'mfs' : 'single',
              market.usd_index[t],
              income[id],
              capitalLoss[id],
              suspended(id),
              tables,
            );
      // Each person's part of a joint return follows their share of its
      // gross income.
      const jointShare = (id: PersonId, part: (i: IncomeLedger) => number) => {
        const total = grossIncome(income.A) + grossIncome(income.B);
        return total > 0 ? part(income[id]) / total : 0;
      };
      // China tax due after crediting the eligible share of US tax paid so far.
      // On a joint return, the income tax on the person's China-taxed share of
      // the joint gross income is eligible.
      const chinaDue = (id: PersonId, us: ReturnType<typeof calculateUS>) => {
        const fx = market.fx[t],
          raw = chinaTax(
            {
              dividends: income[id].dividends * fx,
              interest: income[id].interest_us * fx,
              gross_rent: income[id].rent_gross * fx,
              securities_gain: income[id].cap_gain * fx,
              property_gain_cny: income[id].property_gain_cny,
            },
            tables,
          );
        taxDetail[`${id}_china`] = raw;
        const eligible = joint
            ? us.detail.income_tax * jointShare(id, chinaTaxedIncome)
            : us.eligible_federal,
          eligiblePaid =
            paidUs[filer(id)] * (us.federal > 0 ? eligible / us.federal : 0);
        return applyCredit(raw.before_credit, eligiblePaid * fx).due;
      };
      unpaidUsd = Math.max(0, priorUs - payUsd(priorUs));
      unpaidCny = Math.max(0, priorCn - payCny(priorCn));
      for (let pass = 0; pass < 10; pass++) {
        let billed = 0;
        for (const id of members) {
          const us = usTax(id);
          if (filer(id) === id) {
            billUs[id] = us.federal;
            const deltaUs = Math.max(0, us.federal - paidUs[id]);
            billed += deltaUs;
            paidUs[id] += payUsd(deltaUs);
          }
          if (chinaApplies(s, id, t)) {
            billCn[id] = chinaDue(id, us);
            const deltaCn = Math.max(0, billCn[id] - paidCn[id]);
            billed += deltaCn / market.fx[t];
            paidCn[id] += payCny(deltaCn);
          }
        }
        if (billed < 1) break;
      }
      // Final returns use this year's opening carryforwards, so compute each
      // one before any of them updates.
      const final: Partial<Record<PersonId, ReturnType<typeof calculateUS>>> =
        {};
      for (const id of members) final[filer(id)] ??= usTax(id);
      for (const id of members) {
        const us = final[filer(id)]!;
        if (filer(id) === id) {
          capitalLoss[id] = us.carry;
          if (joint) updateJointPassive(us.suspended);
          else updatePassive(id, us.suspended);
          taxDetail[joint ? 'joint' : id] = us.detail;
          billUs[id] = us.federal;
          unpaidUsd += Math.max(0, us.federal - paidUs[id]);
        }
        if (chinaApplies(s, id, t)) billCn[id] = chinaDue(id, us);
        unpaidCny += Math.max(0, billCn[id] - paidCn[id]);
      }
      // The ledger splits a joint bill by gross-income share; each
      // early-withdrawal penalty stays with its owner.
      if (joint) {
        const us = final.A!,
          penalty = (id: PersonId) =>
            income[id].early_trad * tables.us.early_penalty;
        for (const id of members)
          billUs[id] =
            (us.federal - penalty('A') - penalty('B')) *
              jointShare(id, grossIncome) +
            penalty(id);
      }
      shortfall = cleanResidual(shortfall);
    }
    // 10. End-year balances/indices; leftover unpaid tax is a terminal memo value.
    const wealth = valueWealth(market.fx[t + 1]),
      atMaxAge = t === T - 1,
      exhausted = cleanResidual(wealth.net) <= 0,
      last = atMaxAge || exhausted;
    // A fully funded final age-limit year remains a funding success, even if it spends the last dollar.
    if (exhausted && !atMaxAge && firstDepletion < 0) firstDepletion = t;
    const nominalReal = wealth.net / market.home_index[t + 1],
      liquidReal = (wealth.usd * market.fx[t + 1]) / market.home_index[t + 1],
      usdReal = (wealth.usd + wealth.equity) / market.usd_index[t + 1];
    if (year - s.people.A.birth_year === 85) {
      at85Cny = nominalReal;
      at85Usd = usdReal;
    }
    const quota =
      convertUsd > s.market.fx_quota_usd_per_person * (s.people.B ? 2 : 1);
    if (quota) quotaYears++;
    if (forced) summary.flags[BI.forced_sale] = 1;
    if (saleFailed) summary.flags[BI.sale_failed] = 1;
    if (last)
      finish(t, wealth, atMaxAge ? 'max_age' : 'net_assets_nonpositive');
    const h2cny = s.people.domicile === 'US' ? market.fx[t] : 1;
    const row: Record<string, number> = {
      year,
      age_A: year - s.people.A.birth_year,
      age_B: s.people.B ? year - s.people.B.birth_year : -1,
      fx: market.fx[t + 1],
      home_index: market.home_index[t + 1],
      usd_index: market.usd_index[t + 1],
      spend_cny: cost.spend * h2cny,
      medical_cny: cost.medical * h2cny,
      medical_base_cny: cost.medical_base * h2cny,
      medical_shock_cny: cost.medical_shock * h2cny,
      one_time_cny: cost.one_time_cny + cost.one_time_usd * market.fx[t],
      included_consumption_cny: cost.included * h2cny,
      additional_consumption_cny: cost.additional * h2cny,
      rent_cash_usd: rent,
      rmd_usd: rmd,
      portfolio_return: priorReturn,
      withdraw_usd: withdrawUsd,
      convert_usd: convertUsd,
      tax_us_A: billUs.A,
      tax_us_B: s.people.B ? billUs.B : 0,
      tax_cn_A: billCn.A,
      tax_cn_B: s.people.B ? billCn.B : 0,
      liquid_usd: wealth.usd,
      property_equity_usd: wealth.equity,
      net_worth_cny: wealth.net,
      net_worth_cny_real: nominalReal,
      liquid_cny_real: liquidReal,
      net_worth_usd_real: usdReal,
      shortfall_cny: shortfall,
      forced_sale: Number(forced),
      sale_failed: Number(saleFailed),
      fx_quota_flag: Number(quota),
      spend_mult: spendMult,
    };
    for (let f = 0; f < LEDGER_FIELDS.length; f++) {
      const value = row[LEDGER_FIELDS[f]];
      if (!Number.isFinite(value) && LEDGER_FIELDS[f] !== 'portfolio_return')
        throw new SimulationError({
          code: 'NONFINITE_MODEL',
          message: `Nonfinite ${LEDGER_FIELDS[f]}`,
          path_id: pathId,
          year,
        });
      ledger[t * LEDGER_FIELDS.length + f] = value;
    }
    for (let f = 0; f < CHART_FIELDS.length; f++)
      charts[t * CHART_FIELDS.length + f] = row[CHART_FIELDS[f]];
    accounts.forEach((a) => (a.prior_year_end_balance = accountBalance(a)));
    if (trace)
      years.push({
        year,
        report: {
          starting_liquid_usd: openingWealth!.usd,
          starting_net_worth_cny: openingWealth!.net,
          spend_excluding_medical_cny: cost.spend_excluding_medical * h2cny,
          medical_total_cny: cost.medical_total * h2cny,
          annual_investment_return:
            reportInvested > 0 ? reportGrowth / reportInvested : null,
        },
        medical_detail: {
          base_cny: cost.medical_base * h2cny,
          shock_cny: cost.medical_shock * h2cny,
          late_life_care_cny: cost.late_life_care * h2cny,
        },
        investment_gain: { ...reportGains },
        investment_taxable: { ...reportTaxable },
        investment_opening: { ...reportOpening },
        phases: YEAR_PHASES,
        income: structuredClone(income),
        accounts: structuredClone(accounts),
        properties: structuredClone(properties),
        sales: structuredClone(sales),
        terminal: terminal ? structuredClone(terminal) : undefined,
        tax_detail: structuredClone(taxDetail),
        capital_loss_carryforward: { ...capitalLoss },
      });
    if (last) break;
  }
  if (!terminal || !stop)
    throw new SimulationError({
      code: 'HORIZON',
      message:
        'The configured planning horizon did not produce an ending summary',
      path_id: pathId,
    });
  return {
    ledger,
    market,
    years,
    stop,
    charts,
    summary,
    market_samples: {
      fx: market.fx,
      home_cpi: market.home_cpi,
      usd_cpi: market.us_cpi,
    },
  };
}
export function simulatePath(
  request: RunRequest,
  refs: PublicReferenceBundle,
  pathId: number,
): CompactPathResult {
  const r = runPath(request, refs, pathId, false);
  return {
    path_id: pathId,
    charts: r.charts,
    summary: r.summary,
    market_samples: r.market_samples,
  };
}
export function replayPathLedger(
  request: RunRequest,
  refs: PublicReferenceBundle,
  pathId: number,
  controlledMarket?: import('./types').MarketPath,
): DetailedReplay {
  const r = runPath(request, refs, pathId, true, controlledMarket);
  return {
    path_id: pathId,
    ledger: r.ledger,
    market: r.market,
    years: r.years,
    stop: r.stop,
  };
}
