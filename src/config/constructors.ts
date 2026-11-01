import example from './example-template.json' with { type: 'json' };
import control from './control-template.json' with { type: 'json' };
import type { DraftScenario, AccountConfig } from '../model/types';
import { fixedAccountSlots } from '../model/types';
import { normalizeScenario } from './config';

function normalized(value: unknown): DraftScenario {
  const result = normalizeScenario(value as DraftScenario);
  if (!result.ok) throw new Error(JSON.stringify(result.issues));
  return result.value;
}
// The fixed accounts in withdraw order, identities only.
function accountIdentities(twoPeople: boolean) {
  return fixedAccountSlots(twoPeople).map(({ type, owner }) => ({
    name: type,
    type,
    ...(owner ? { owner } : {}),
  }));
}
// Balances are blank (0) and cash is the neutral starting allocation; the user
// adjusts balances and splits.
export function fixedAccounts(twoPeople: boolean): AccountConfig[] {
  return accountIdentities(twoPeople).map(
    (a) => ({ ...a, balance: 0, allocation: { usd_cash: 1 } }) as AccountConfig,
  );
}
// Adding or removing Person B reshapes the fixed accounts: B's retirement
// accounts appear empty or disappear, and a one-person household owns every
// property as Person A and has no married filing choice.
export function withHouseholdSize(
  draft: DraftScenario,
  twoPeople: boolean,
): DraftScenario {
  const next = structuredClone(draft),
    people = (next.people ??= {}),
    old = next.accounts ?? [];
  if (twoPeople) people.B ??= {};
  else {
    delete people.B;
    delete people.filing_status;
  }
  const find = (type: string, owner?: string) =>
    old.find(
      (a) =>
        a?.type === type &&
        (owner === undefined ||
          ((a as { owner?: string }).owner ?? 'A') === owner),
    );
  next.accounts = fixedAccountSlots(twoPeople).map(
    ({ type, owner }) =>
      find(type, owner) ?? {
        name: type,
        type,
        owner,
        balance: 0,
        allocation: structuredClone(
          find(type, 'A')?.allocation ?? { usd_cash: 1 },
        ),
      },
  ) as DraftScenario['accounts'];
  if (!twoPeople) for (const p of next.properties ?? []) p.share_A = 1;
  return next;
}
// The guided setups' starting investment mix.
export const GUIDE_MIX = { us_stocks: 0.6, us_bonds: 0.3, usd_cash: 0.1 };
// Power-mode starting points, filled only where the draft is silent so given
// answers survive: the guide mix in every account, late-life care on at 5,000
// a month, pensions without COLA and no last-resort property sale. Saved
// files keep the schema defaults.
export function withGuideDefaults(draft: DraftScenario): DraftScenario {
  const next = structuredClone(draft);
  for (const a of next.accounts ?? []) a.allocation ??= { ...GUIDE_MIX };
  const care = ((next.medical ??= {}).late_life_care ??= {});
  care.enabled ??= true;
  care.monthly ??= 5000;
  (next.withdrawals ??= {}).last_resort_property_sale ??= false;
  for (const p of [next.people?.A, next.people?.B])
    if (p) (p.pension ??= {}).cola ??= false;
  return next;
}
export function createEmptyDraft(): DraftScenario {
  return {
    schema_version: 1,
    simulation: {},
    people: { A: {}, B: {} },
    one_time: [],
    // Fixed identities only; balances and allocations stay blank until answered.
    accounts: accountIdentities(true) as DraftScenario['accounts'],
    properties: [],
    withdrawals: {},
  };
}
export function createExampleDraft(): DraftScenario {
  return normalized(structuredClone(example));
}
export function createControlDraft(): DraftScenario {
  return normalized(structuredClone(control));
}
export function createHouseholdDraft(): DraftScenario {
  const d = createControlDraft();
  d.simulation = { ...d.simulation, n_paths: 2000, max_age: 110 };
  delete d.people!.B!.us_income_tax_status;
  const basic = () => ({ allocation: { usd_cash: 1 } });
  d.accounts = [
    { name: 'brokerage', type: 'brokerage', balance: 3700000, ...basic() },
    ...(['A', 'B'] as const).map((owner) => ({
      name: 'after_tax',
      type: 'after_tax',
      owner,
      balance: 0,
      ...basic(),
    })),
    ...(['A', 'B'] as const).map((owner) => ({
      name: 'pre_tax',
      type: 'pre_tax',
      owner,
      balance: 800000,
      ...basic(),
    })),
  ] as DraftScenario['accounts'];
  d.withdrawals = {
    last_resort_property_sale: false,
  };
  d.properties = [
    {
      id: 'household_property_unresolved',
      share_A: 0.5,
      value: 2000000,
      mortgage_balance: 731000,
      strategy: 'hold',
    },
  ];
  return d;
}
