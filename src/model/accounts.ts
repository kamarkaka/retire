import type {
  AccountConfig,
  AccountState,
  ScenarioConfig,
  PersonId,
  IncomeLedger,
  MarketPath,
  AssetClass,
  TaxTables,
} from './types';
import { cleanResidual } from './errors';
export const ASSETS: AssetClass[] = ['us_stocks', 'us_bonds', 'usd_cash'];
export const INCOME_FIELDS =
  `interest_us dividends cap_gain trad_own pension roth early_trad rental_net rent_gross ordinary_property_gain ltcg_property property_gain_cny passive_released`.split(
    ' ',
  ) as (keyof IncomeLedger)[];
export function emptyIncome(): IncomeLedger {
  return Object.fromEntries(INCOME_FIELDS.map((k) => [k, 0])) as IncomeLedger;
}
// Both people's income on one joint return.
export function combinedIncome(a: IncomeLedger, b: IncomeLedger): IncomeLedger {
  return Object.fromEntries(
    INCOME_FIELDS.map((k) => [k, a[k] + b[k]]),
  ) as IncomeLedger;
}
export function initialAccount(
  config: AccountConfig,
  twoPeople: boolean,
): AccountState {
  // Liquid assets split by share_A; each retirement account has one owner.
  const shareA = !twoPeople
    ? 1
    : config.type === 'brokerage'
      ? config.share_A
      : Number(config.owner === 'A');
  const shares = { A: shareA, B: 1 - shareA };
  return {
    name: config.name,
    shares,
    values: Object.fromEntries(
      ASSETS.map((k) => [k, config.balance * (config.allocation[k] ?? 0)]),
    ),
    bases:
      config.type === 'brokerage'
        ? Object.fromEntries(
            ASSETS.map((k) => [
              k,
              config.balance * (config.allocation[k] ?? 0),
            ]),
          )
        : {},
    prior_year_end_balance: config.balance,
  };
}
export function accountBalance(a: AccountState) {
  return Object.values(a.values).reduce((n, v) => n + (v ?? 0), 0);
}
export function attribute(
  income: Record<PersonId, IncomeLedger>,
  shares: Record<PersonId, number>,
  key: keyof IncomeLedger,
  amount: number,
) {
  for (const id of ['A', 'B'] as const) income[id][key] += amount * shares[id];
}
export function access(
  config: AccountConfig,
  state: AccountState,
  s: ScenarioConfig,
  year: number,
) {
  if (config.type === 'brokerage') return true;
  // A retirement account opens once its owner reaches the access age.
  return (['A', 'B'] as const).some((id) => {
    const person = s.people[id];
    if (!person || !(state.shares[id] > 0)) return false;
    const age = year - person.birth_year;
    return (
      age >= 60 ||
      (config.type === 'pre_tax' &&
        ((config.rule_of_55 && age >= 55) || config.allow_early_trad))
    );
  });
}
export function sellAsset(
  state: AccountState,
  key: AssetClass,
  amount: number,
  taxable: boolean,
) {
  const value = state.values[key] ?? 0,
    sold = Math.min(Math.max(0, amount), value);
  if (value === 0) return 0;
  const basis = ((state.bases[key] ?? 0) * sold) / value;
  state.values[key] = cleanResidual(value - sold);
  if (taxable)
    state.bases[key] = cleanResidual((state.bases[key] ?? 0) - basis);
  return taxable && key !== 'us_bonds' ? sold - basis : 0; // Bonds are held to maturity: coupon only, zero-gain sales.
}
export function withdrawAccount(
  config: AccountConfig,
  state: AccountState,
  requested: number,
  s: ScenarioConfig,
  year: number,
  income: Record<PersonId, IncomeLedger>,
) {
  const balance = accountBalance(state),
    amount = Math.min(Math.max(requested, 0), balance);
  if (!amount || !balance) return 0;
  let gain = 0;
  for (const key of ASSETS)
    gain += sellAsset(
      state,
      key,
      (amount * (state.values[key] ?? 0)) / balance,
      config.type === 'brokerage',
    );
  if (config.type === 'brokerage')
    attribute(income, state.shares, 'cap_gain', gain);
  else {
    attribute(
      income,
      state.shares,
      config.type === 'after_tax' ? 'roth' : 'trad_own',
      amount,
    );
    // The early-withdrawal penalty applies per owner, on each underage
    // owner's share.
    if (config.type === 'pre_tax')
      for (const id of ['A', 'B'] as const) {
        const person = s.people[id];
        if (!person || !(state.shares[id] > 0)) continue;
        const age = year - person.birth_year;
        if (age < 60 && !(config.rule_of_55 && age >= 55))
          income[id].early_trad += amount * state.shares[id];
      }
  }
  return amount;
}
export function depositAccount(
  config: AccountConfig,
  state: AccountState,
  amount: number,
) {
  for (const key of ASSETS) {
    const part = amount * (config.allocation[key] ?? 0);
    state.values[key] = (state.values[key] ?? 0) + part;
    if (config.type === 'brokerage')
      state.bases[key] = (state.bases[key] ?? 0) + part;
  }
}
export function growAccount(
  config: AccountConfig,
  state: AccountState,
  s: ScenarioConfig,
  t: number,
  market: MarketPath,
  income: Record<PersonId, IncomeLedger>,
) {
  let opening = 0,
    growth = 0;
  const byAsset: Record<AssetClass, number> = {
    us_stocks: 0,
    us_bonds: 0,
    usd_cash: 0,
  };
  const taxable: Record<AssetClass, number> = {
    us_stocks: 0,
    us_bonds: 0,
    usd_cash: 0,
  };
  const openingByAsset: Record<AssetClass, number> = {
    us_stocks: 0,
    us_bonds: 0,
    usd_cash: 0,
  };
  for (const key of ASSETS) {
    const value = state.values[key] ?? 0,
      returnValue = market[key][t];
    opening += value;
    growth += value * returnValue;
    byAsset[key] += value * returnValue;
    openingByAsset[key] += value;
    state.values[key] = value * (1 + returnValue);
    if (config.type !== 'brokerage' || value === 0) continue;
    const yieldRate =
        key === 'usd_cash'
          ? returnValue
          : key === 'us_stocks'
            ? s.market.income_yield_us_stocks
            : s.market.income_yield_us_bonds,
      earnings = value * yieldRate;
    taxable[key] += earnings;
    state.bases[key] = (state.bases[key] ?? 0) + earnings;
    attribute(
      income,
      state.shares,
      key === 'us_stocks' ? 'dividends' : 'interest_us',
      earnings,
    );
  }
  return { opening, growth, byAsset, taxable, openingByAsset };
}
export function rebalance(
  config: AccountConfig,
  state: AccountState,
  income: Record<PersonId, IncomeLedger>,
) {
  const total = accountBalance(state);
  let cash = 0,
    gain = 0;
  for (const key of ASSETS) {
    const sell = Math.max(
      0,
      (state.values[key] ?? 0) - total * (config.allocation[key] ?? 0),
    );
    gain += sellAsset(state, key, sell, config.type === 'brokerage');
    cash += sell;
  }
  for (const key of ASSETS) {
    const buy = Math.max(
      0,
      total * (config.allocation[key] ?? 0) - (state.values[key] ?? 0),
    );
    state.values[key] = (state.values[key] ?? 0) + buy;
    if (config.type === 'brokerage')
      state.bases[key] = (state.bases[key] ?? 0) + buy;
    cash -= buy;
  }
  if (config.type === 'brokerage')
    attribute(income, state.shares, 'cap_gain', gain);
  return gain;
}
export function rmdAmount(
  balance: number,
  age: number,
  birthYear: number,
  tables: TaxTables,
) {
  const start =
    birthYear < 1960
      ? tables.us.rmd_start_age.before_1960
      : tables.us.rmd_start_age.from_1960;
  return age < start
    ? 0
    : balance /
        tables.us.uniform_lifetime[String(Math.min(120, Math.max(72, age)))];
}
