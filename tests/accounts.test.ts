import { describe, it, expect } from 'vitest';
import {
  validateScenario,
  normalizeScenario,
  makeRunRequest,
} from '../src/config/config';
import {
  createControlDraft,
  createExampleDraft,
  withHouseholdSize,
} from '../src/config/constructors';
import { replayPathLedger } from '../src/model/engine';
import {
  initialAccount,
  withdrawAccount,
  growAccount,
  emptyIncome,
  rebalance,
  access,
} from '../src/model/accounts';
import { generateMarketPath } from '../src/model/market';
import { references } from '../src/reference/bundle';
import { arithmeticReferences } from '../verification/market-tapes';
import type {
  ScenarioConfig,
  BrokerageAccountConfig,
  RetirementAccountConfig,
} from '../src/model/types';

function control(): ScenarioConfig {
  const r = validateScenario(createControlDraft(), references);
  if (!r.ok) throw new Error(JSON.stringify(r.issues));
  return r.value.scenario;
}
function ledgers() {
  return { A: emptyIncome(), B: emptyIncome() };
}

describe('fixed accounts with user-set ownership', () => {
  it('takes the liquid share and retirement owners from the config', () => {
    const liquid = {
      name: 'brokerage',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_stocks: 1 },
      share_A: 0.7,
    } as BrokerageAccountConfig;
    expect(initialAccount(liquid, true).shares).toEqual({ A: 0.7, B: 1 - 0.7 });
    expect(initialAccount(liquid, false).shares).toEqual({ A: 1, B: 0 });
    const preB = {
      name: 'pre_tax',
      type: 'pre_tax',
      owner: 'B',
      balance: 100000,
      allocation: { usd_cash: 1 },
    } as RetirementAccountConfig;
    expect(initialAccount(preB, true).shares).toEqual({ A: 0, B: 1 });
    expect(initialAccount({ ...preB, owner: 'A' }, true).shares).toEqual({
      A: 1,
      B: 0,
    });
  });
  it('rejects retired keys and misplaced ownership keys', () => {
    const refs = arithmeticReferences(0.03, 0);
    for (const type of ['cash_cny', 'cash_usd']) {
      const d = createControlDraft();
      Object.assign(d.accounts![0], { type });
      expect(validateScenario(d, refs).ok).toBe(false);
    }
    const retired = createControlDraft();
    (retired.accounts![0] as Record<string, unknown>).interest_rate = 0;
    const vRetired = validateScenario(retired, refs);
    if (vRetired.ok) throw new Error('interest_rate should fail');
    expect(
      vRetired.issues.some(
        (i) =>
          i.code === 'unknown_key' && i.path === 'accounts.0.interest_rate',
      ),
    ).toBe(true);
    // Owners belong to retirement accounts; the share to liquid assets.
    for (const [index, key, value] of [
      [0, 'owner', 'A'],
      [1, 'share_A', 0.5],
    ] as const) {
      const d = createExampleDraft();
      (d.accounts![index] as Record<string, unknown>)[key] = value;
      const v = validateScenario(d, refs);
      if (v.ok) throw new Error(`${key} on account ${index} should fail`);
      expect(v.issues.some((i) => i.path === `accounts[${index}].${key}`)).toBe(
        true,
      );
    }
    const share = createExampleDraft();
    (share.accounts![0] as Record<string, unknown>).share_A = 1.2;
    const vShare = validateScenario(share, refs);
    if (vShare.ok) throw new Error('share above 1 should fail');
    expect(vShare.issues.some((i) => i.path === 'accounts[0].share_A')).toBe(
      true,
    );
  });
  it('applies the liquid share only when A and B have different tax statuses', () => {
    const share = (d: ReturnType<typeof createExampleDraft>) => {
      const n = normalizeScenario(d);
      if (!n.ok) throw new Error(JSON.stringify(n.issues));
      return (n.value.accounts![0] as { share_A?: number }).share_A;
    };
    const mixed = createExampleDraft();
    (mixed.accounts![0] as Record<string, unknown>).share_A = 0.8;
    expect(share(mixed)).toBe(0.8);
    const citizens = structuredClone(mixed);
    citizens.people!.B!.us_citizen = true;
    delete citizens.people!.B!.us_income_tax_status;
    expect(share(citizens)).toBe(0.5);
    expect(share(withHouseholdSize(mixed, false))).toBe(1);
  });
  it('fixes brokerage income treatment by asset class', () => {
    const s = control();
    s.market.income_yield_us_stocks = 0.02;
    s.market.income_yield_us_bonds = 0.05;
    const m = generateMarketPath(s, references, 0);
    const run = (allocation: BrokerageAccountConfig['allocation']) => {
      const income = ledgers();
      const config = {
        name: 'b',
        type: 'brokerage',
        balance: 100000,
        allocation,
      } as BrokerageAccountConfig;
      growAccount(config, initialAccount(config, false), s, 0, m, income);
      return income.A;
    };
    const stocks = run({ us_stocks: 1 });
    expect(stocks.dividends).toBe(2000);
    expect(stocks.interest_us).toBe(0);
    const bonds = run({ us_bonds: 1 });
    expect(bonds.interest_us).toBe(5000);
    expect(bonds.dividends).toBe(0);
    const cash = run({ usd_cash: 1 }),
      expected = 100000 * m.usd_cash[0];
    expect(cash.interest_us).toBeCloseTo(expected, 8);
    expect(cash.dividends).toBe(0);
  });
  it('reports growth broken down by asset class', () => {
    const s = control(),
      m = generateMarketPath(s, references, 0),
      income = ledgers();
    const config = {
      name: 'b',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_stocks: 0.5, us_bonds: 0.3, usd_cash: 0.2 },
    } as BrokerageAccountConfig;
    const r = growAccount(
      config,
      initialAccount(config, false),
      s,
      0,
      m,
      income,
    );
    expect(r.byAsset.us_stocks).toBeCloseTo(50000 * m.us_stocks[0], 8);
    expect(r.byAsset.us_bonds).toBeCloseTo(30000 * m.us_bonds[0], 8);
    expect(r.byAsset.usd_cash).toBeCloseTo(20000 * m.usd_cash[0], 8);
    expect(r.openingByAsset).toEqual({
      us_stocks: 50000,
      us_bonds: 30000,
      usd_cash: 20000,
    });
    expect(
      r.byAsset.us_stocks + r.byAsset.us_bonds + r.byAsset.usd_cash,
    ).toBeCloseTo(r.growth, 8);
  });
  it('reports only brokerage yields as currently taxable', () => {
    const s = control(),
      m = generateMarketPath(s, references, 0);
    s.market.income_yield_us_stocks = 0.02;
    s.market.income_yield_us_bonds = 0.05;
    const brokerage = {
      name: 'b',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_stocks: 0.5, us_bonds: 0.3, usd_cash: 0.2 },
    } as BrokerageAccountConfig;
    const r = growAccount(
      brokerage,
      initialAccount(brokerage, false),
      s,
      0,
      m,
      ledgers(),
    );
    expect(r.taxable.us_stocks).toBeCloseTo(50000 * 0.02, 8);
    expect(r.taxable.us_bonds).toBeCloseTo(30000 * 0.05, 8);
    expect(r.taxable.usd_cash).toBeCloseTo(20000 * m.usd_cash[0], 8);
    const retirement = {
      name: 'p',
      type: 'pre_tax',
      balance: 100000,
      allocation: { us_stocks: 0.5, us_bonds: 0.3, usd_cash: 0.2 },
    } as RetirementAccountConfig;
    const deferred = growAccount(
      retirement,
      initialAccount(retirement, false),
      s,
      0,
      m,
      ledgers(),
    );
    expect(deferred.taxable).toEqual({
      us_stocks: 0,
      us_bonds: 0,
      usd_cash: 0,
    });
    expect(deferred.growth).toBeCloseTo(r.growth, 8);
  });
  it('sells bonds at zero gain while stocks realize gains', () => {
    const s = control(),
      income = ledgers();
    const bonds = {
      name: 'b',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_bonds: 1 },
    } as BrokerageAccountConfig;
    const bState = initialAccount(bonds, false);
    // Seasoned holdings: value exceeds basis before the sale.
    bState.bases.us_bonds = 60000;
    expect(withdrawAccount(bonds, bState, 10000, s, 2026, income)).toBe(10000);
    expect(income.A.cap_gain).toBe(0);
    expect(bState.values.us_bonds).toBe(90000);
    const stocks = {
      name: 's',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_stocks: 1 },
    } as BrokerageAccountConfig;
    const sState = initialAccount(stocks, false);
    sState.bases.us_stocks = 60000;
    expect(withdrawAccount(stocks, sState, 10000, s, 2026, income)).toBe(10000);
    expect(income.A.cap_gain).toBe(4000);
  });
  it('rebalancing out of bonds realizes no gain', () => {
    const s = control(),
      income = ledgers();
    const config = {
      name: 'b',
      type: 'brokerage',
      balance: 100000,
      allocation: { us_bonds: 0.5, usd_cash: 0.5 },
    } as BrokerageAccountConfig;
    const state = initialAccount(config, false);
    state.values.us_bonds = 80000;
    state.values.usd_cash = 20000;
    expect(rebalance(config, state, income)).toBe(0);
    expect(income.A.cap_gain).toBe(0);
    expect(state.values.us_bonds).toBe(50000);
    expect(state.values.usd_cash).toBe(50000);
  });
  it('holds no China-source or ordinary-distribution buckets', () => {
    expect('interest_cny_usd' in emptyIncome()).toBe(false);
    expect('ordinary_distributions' in emptyIncome()).toBe(false);
  });
  it('enforces the fixed accounts in order for each household size', () => {
    const refs = arithmeticReferences(0.03, 0);
    expect(validateScenario(createControlDraft(), refs).ok).toBe(true);
    const solo = withHouseholdSize(createControlDraft(), false);
    expect(solo.accounts!.map((a) => a.type)).toEqual([
      'brokerage',
      'after_tax',
      'pre_tax',
    ]);
    expect(validateScenario(solo, refs).ok).toBe(true);
    const swapped = createControlDraft();
    Object.assign(swapped.accounts![1], { owner: 'B' });
    Object.assign(swapped.accounts![2], { owner: 'A' });
    expect(validateScenario(swapped, refs).ok).toBe(false);
    const short = createControlDraft();
    short.accounts = short.accounts!.slice(0, 2);
    const vShort = validateScenario(short, refs);
    if (vShort.ok) throw new Error('two accounts should fail');
    expect(vShort.issues.some((i) => i.path === 'accounts')).toBe(true);
    const renamed = createControlDraft();
    renamed.accounts![0].name = 'save';
    expect(validateScenario(renamed, refs).ok).toBe(false);
    const reordered = createControlDraft();
    reordered.accounts = [
      reordered.accounts![1]!,
      reordered.accounts![0]!,
      reordered.accounts![2]!,
    ];
    expect(validateScenario(reordered, refs).ok).toBe(false);
  });
  it('grants pre-tax early access and rejects the flag elsewhere', () => {
    const refs = arithmeticReferences(0.03, 0);
    const d = createControlDraft();
    Object.assign(d.accounts![3], { allow_early_trad: true });
    const v = validateScenario(d, refs);
    if (!v.ok) throw new Error(JSON.stringify(v.issues));
    const s = v.value.scenario,
      trad = s.accounts[3] as RetirementAccountConfig,
      state = initialAccount(trad, true);
    expect(access(trad, state, s, 2026)).toBe(true);
    expect(access({ ...trad, allow_early_trad: false }, state, s, 2026)).toBe(
      false,
    );
    const bad = createControlDraft();
    Object.assign(bad.accounts![0], { allow_early_trad: true });
    const r = validateScenario(bad, refs);
    if (r.ok) throw new Error('brokerage early flag should fail');
    expect(
      r.issues.some((i) => i.path === 'accounts[0].allow_early_trad'),
    ).toBe(true);
    const roth = createControlDraft();
    Object.assign(roth.accounts![1], { rule_of_55: true });
    expect(validateScenario(roth, refs).ok).toBe(false);
  });
  it('opens each retirement account at its own owner’s access age', () => {
    const refs = arithmeticReferences(0.03, 0);
    const firstYear = (ageB: number) => {
      const d = createControlDraft(),
        start = d.simulation!.start_year!;
      d.people!.A!.birth_year = start - 60;
      d.people!.B!.birth_year = start - ageB;
      d.simulation!.max_age = 62;
      d.budget = { annual: 10000, included_health: 0 };
      d.accounts = d.accounts!.map((a) => ({
        ...a,
        balance: a.type === 'pre_tax' ? 100000 : 0,
      }));
      const v = validateScenario(d, refs);
      if (!v.ok) throw new Error(JSON.stringify(v.issues));
      return replayPathLedger(makeRunRequest(v.value.scenario, refs), refs, 0)
        .years[0].income;
    };
    // B is 50, so only A's pre-tax account pays, and B owes no penalty.
    const young = firstYear(50);
    expect(young.A.trad_own).toBeGreaterThan(0);
    expect(young.B.trad_own).toBe(0);
    expect(young.B.early_trad).toBe(0);
    // Once both accounts are open, equal balances pay equal parts.
    const both = firstYear(61);
    expect(both.A.trad_own).toBeGreaterThan(0);
    expect(both.B.trad_own).toBe(both.A.trad_own);
  });
  it('attributes liquid-asset income by Person A’s share', () => {
    const refs = arithmeticReferences(0.03, 0),
      d = createExampleDraft();
    d.simulation!.max_age =
      d.simulation!.start_year! - d.people!.B!.birth_year!;
    const income = (shareA: number) => {
      (d.accounts![0] as Record<string, unknown>).share_A = shareA;
      const v = validateScenario(d, refs);
      if (!v.ok) throw new Error(JSON.stringify(v.issues));
      return replayPathLedger(makeRunRequest(v.value.scenario, refs), refs, 0)
        .years[0].income;
    };
    const allA = income(1),
      allB = income(0);
    expect(allA.A.dividends).toBeGreaterThan(0);
    expect(allA.B.dividends).toBe(0);
    expect(allB.A.dividends).toBe(0);
    expect(allB.B.dividends).toBeCloseTo(allA.A.dividends, 6);
  });
  it('splits an older two-person file’s shared retirement accounts evenly', () => {
    const current = createExampleDraft(),
      byType = (type: string) =>
        current.accounts!.filter((a) => a.type === type),
      merged = (type: string) => {
        const [a, b] = byType(type) as Record<string, unknown>[];
        const { owner: _owner, ...rest } = a;
        return {
          ...rest,
          balance: (a.balance as number) + (b.balance as number),
        };
      };
    const old = structuredClone(current);
    old.accounts = [
      current.accounts![0],
      merged('after_tax'),
      merged('pre_tax'),
    ] as typeof old.accounts;
    const n = normalizeScenario(old);
    if (!n.ok) throw new Error(JSON.stringify(n.issues));
    expect(n.value.accounts).toEqual(current.accounts);
  });
  it('reshapes accounts and properties when Person B comes or goes', () => {
    const two = createExampleDraft(),
      one = withHouseholdSize(two, false);
    expect(one.people!.B).toBeUndefined();
    expect(one.accounts).toEqual(
      two.accounts!.filter((a) => (a as { owner?: string }).owner !== 'B'),
    );
    expect(one.properties!.every((p) => p.share_A === 1)).toBe(true);
    const back = withHouseholdSize(one, true);
    expect(back.people!.B).toEqual({});
    const preB = back.accounts![4] as Record<string, unknown>;
    expect(preB).toMatchObject({ type: 'pre_tax', owner: 'B', balance: 0 });
    expect(preB.allocation).toEqual(back.accounts![3]!.allocation);
  });
});
