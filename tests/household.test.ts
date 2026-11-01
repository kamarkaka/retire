import { describe, it, expect } from 'vitest';
import {
  createControlDraft,
  createExampleDraft,
  withHouseholdSize,
} from '../src/config/constructors';
import {
  validateScenario,
  makeRunRequest,
  normalizeScenario,
} from '../src/config/config';
import { replayPathLedger } from '../src/model/engine';
import { LEDGER_FIELDS, LI } from '../src/model/layout';
import { arithmeticReferences } from '../verification/market-tapes';

function run(opts: {
  couple: boolean;
  domicile: 'US' | 'China';
  aStatus: 'resident' | 'nonresident';
  bStatus: 'resident' | 'nonresident';
  balance?: number;
  filing?: 'mfs' | 'mfj';
  shareA?: number;
}) {
  const d = opts.couple
    ? createControlDraft()
    : withHouseholdSize(createControlDraft(), false);
  d.simulation!.max_age = 42;
  d.people!.domicile = opts.domicile;
  d.people!.A!.us_citizen = opts.aStatus === 'resident';
  d.people!.A!.us_income_tax_status = opts.aStatus;
  if (opts.couple) {
    d.people!.B!.us_citizen = opts.bStatus === 'resident';
    d.people!.B!.us_income_tax_status = opts.bStatus;
  }
  const account = d.accounts![0];
  if (account.type !== 'brokerage')
    throw new Error('Expected brokerage control');
  account.balance = opts.balance ?? 5000000;
  if (opts.shareA !== undefined) account.share_A = opts.shareA;
  if (opts.filing) d.people!.filing_status = opts.filing;
  d.budget!.annual = d.budget!.included_health = 0;
  d.market!.fx_spot = d.market!.fx_fair_value = 1;
  d.market!.home_cpi_mean = d.market!.home_cpi_start = 0;
  const refs = arithmeticReferences(0.03, 0),
    v = validateScenario(d, refs);
  if (!v.ok) throw new Error(JSON.stringify(v.issues));
  const req = makeRunRequest(v.value.scenario, refs),
    r = replayPathLedger(req, refs, 0);
  const at = (t: number, f: number) => r.ledger[t * LEDGER_FIELDS.length + f];
  return {
    req,
    years: r.years.length,
    bill: {
      usA: at(1, LI.tax_us_A),
      usB: at(1, LI.tax_us_B),
      cnA: at(1, LI.tax_cn_A),
      cnB: at(1, LI.tax_cn_B),
    },
    absent: { ageB: at(1, LI.age_B) },
  };
}
// Reference-table hand derivations (3% arithmetic tape, $5M cash at 2026 schedules):
// year-0 interest is $150k ($75k per half); MFS tax on $75k is $7,670 and
// single tax on $150k is $24,734. Year-1 bills follow from the balance left
// after year-0 tax, since tax is paid the same year.
// Cash growth is taxed as interest with stepped-up basis, so tax-payment withdrawals add no gains.
// A US citizen living in China keeps the six-year exemption; China taxes only
// non-citizens, at 20% less a same-year credit for US tax.
// single/MFS coincide below $105,700 but NIIT thresholds differ (single $200k, MFS $125k).
describe('one-or-two-person households with one domicile country', () => {
  it('runs a one-person US household with absent-person sentinels', () => {
    const r = run({
      couple: false,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    expect(r.years).toBe(3);
    expect(r.req.manifest.start_age_B).toBe(-1);
    expect(r.req.manifest.horizon).toBe(3);
    expect(r.absent).toEqual({ ageB: -1 });
    expect(r.bill.usA).toBeCloseTo(25635.9152, 4);
    expect(r.bill.usB).toBe(0);
    expect(r.bill.cnA).toBe(0);
    expect(r.bill.cnB).toBe(0);
  });
  it('uses single-filer US schedules for one person and married-separate for two', () => {
    const single = run({
      couple: false,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    // The couple holds twice the balance so A's even half earns the same
    // income the single filer earns in full.
    const couple = run({
      couple: true,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
      balance: 10000000,
    });
    // Same starting income; the couple pays more because the MFS NIIT threshold ($125k) bites while single ($200k) does not.
    // The joint pool also funds A's tax from shared capital, so A's year-1 base runs slightly above the single trajectory.
    expect(single.bill.usA).toBeCloseTo(25635.9152, 4);
    expect(couple.bill.usA).toBeCloseTo(26827.89772, 4);
    expect(couple.bill.usA).toBeGreaterThan(single.bill.usA);
  });
  it('routes China tax to non-citizens by household domicile', () => {
    const china = run({
      couple: true,
      domicile: 'China',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    // Year 0: A pays $7,670 US tax and no China tax; NRA B pays no US tax and
    // $15,000 China tax. Year 1: $5,127,330 earns $76,909.95 per half, so A
    // pays $8,090.189 and B pays China $15,381.99.
    expect(china.bill.usA).toBeCloseTo(8090.189, 4);
    expect(china.bill.usB).toBe(0);
    expect(china.bill.cnA).toBe(0);
    expect(china.bill.cnB).toBeCloseTo(15381.99, 4);
    const us = run({
      couple: true,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    expect(us.bill.cnA).toBe(0);
    expect(us.bill.cnB).toBe(0);
    expect(us.bill.usA).toBeGreaterThan(0);
  });
  it('selects the resident or NRA branch per member in every household', () => {
    const bResident = run({
      couple: true,
      domicile: 'China',
      aStatus: 'resident',
      bStatus: 'resident',
    });
    // Two citizens in China owe China nothing: year 0 costs $7,670 each, and
    // $5,134,660 then earns $77,019.90 per half, taxed $8,114.378.
    expect(bResident.bill.usA).toBeCloseTo(8114.378, 4);
    expect(bResident.bill.usB).toBeCloseTo(8114.378, 4);
    expect(bResident.bill.cnA).toBe(0);
    expect(bResident.bill.cnB).toBe(0);
    const aResident = run({
      couple: false,
      domicile: 'China',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    // A citizen alone in China pays US tax only, exactly as in the US.
    expect(aResident.bill.usA).toBeCloseTo(25635.9152, 4);
    expect(aResident.bill.usB).toBe(0);
    expect(aResident.bill.cnA).toBe(0);
    expect(aResident.bill.cnB).toBe(0);
    const aNra = run({
      couple: false,
      domicile: 'China',
      aStatus: 'nonresident',
      bStatus: 'nonresident',
    });
    expect(aNra.bill.usA).toBe(0);
    expect(aNra.bill.usB).toBe(0);
    expect(aNra.bill.cnA).toBeCloseTo(30720, 4);
    expect(aNra.bill.cnB).toBe(0);
    const bNraUS = run({
      couple: true,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
    });
    expect(bNraUS.bill.usB).toBe(0);
    expect(bNraUS.bill.usA).toBeGreaterThan(0);
  });
  it('rejects second-person references in a one-person household', () => {
    const solo = () => withHouseholdSize(createControlDraft(), false);
    expect(validateScenario(solo(), arithmeticReferences(0.03, 0)).ok).toBe(
      true,
    );
    // Dropping B without B's accounts leaves an invalid account layout.
    const leftover = createControlDraft();
    delete leftover.people!.B;
    const vLeft = validateScenario(leftover, arithmeticReferences(0.03, 0));
    if (vLeft.ok) throw new Error("B's leftover accounts should fail");
    expect(vLeft.issues.some((i) => i.path === 'accounts')).toBe(true);
    // A one-person household cannot give B a retirement account.
    const soleB = solo();
    (soleB.accounts![2] as Record<string, unknown>).owner = 'B';
    expect(validateScenario(soleB, arithmeticReferences(0.03, 0)).ok).toBe(
      false,
    );
    const care = createControlDraft();
    delete care.people!.B;
    care.medical!.late_life_care = {
      enabled: true,
      start_age: 60,
      age_of: 'B',
      monthly: 1000,
      real_growth: 0,
    } as never;
    const vCare = validateScenario(care, arithmeticReferences(0.03, 0));
    if (vCare.ok) throw new Error('removed care selector should fail');
    expect(
      vCare.issues.some(
        (i) =>
          i.code === 'unknown_key' &&
          i.path === 'medical.late_life_care.age_of',
      ),
    ).toBe(true);
    const example = createExampleDraft();
    delete example.people!.B;
    const vExample = validateScenario(example, arithmeticReferences(0.03, 0));
    if (vExample.ok)
      throw new Error('example second-person holdings should fail');
    expect(
      vExample.issues.some((i) => i.path === 'properties[0].share_A'),
    ).toBe(true);
    const emptyB = createControlDraft();
    emptyB.people!.B = {};
    const vEmpty = validateScenario(emptyB, arithmeticReferences(0.03, 0));
    if (vEmpty.ok) throw new Error('empty B should fail');
    expect(vEmpty.issues.some((i) => i.path === 'people.B.birth_year')).toBe(
      true,
    );
  });
  it('files one joint return whose total ignores who owns the liquid assets', () => {
    // US citizen A and NRA B in the US, filing jointly. Year 0: $150k of
    // interest, TI $117,800, tax $15,340. Year 1: $5,134,660 earns
    // $154,039.80, TI $121,839.80, tax $16,228.756, split by gross-income share.
    const joint = (shareA: number) =>
      run({
        couple: true,
        domicile: 'US',
        aStatus: 'resident',
        bStatus: 'nonresident',
        filing: 'mfj',
        shareA,
      });
    const even = joint(0.5),
      tilted = joint(0.2);
    expect(even.bill.usA + even.bill.usB).toBeCloseTo(16228.756, 4);
    expect(even.bill.usA).toBeCloseTo(8114.378, 4);
    expect(tilted.bill.usA + tilted.bill.usB).toBeCloseTo(16228.756, 4);
    expect(tilted.bill.usA).toBeCloseTo(3245.7512, 4);
    // Separate returns: B's interest is US-exempt for an NRA, so only A's half
    // is taxed: $7,670 in year 0, then $8,139.689 on $77,134.95.
    const separate = run({
      couple: true,
      domicile: 'US',
      aStatus: 'resident',
      bStatus: 'nonresident',
      filing: 'mfs',
      shareA: 0.5,
    });
    expect(separate.bill.usA).toBeCloseTo(8139.689, 4);
    expect(separate.bill.usB).toBe(0);
  });
  it('allows a joint return only for two people with a US citizen', () => {
    const refs = arithmeticReferences(0.03, 0),
      filingIssues = (d: ReturnType<typeof createControlDraft>) => {
        const v = validateScenario(d, refs);
        return v.ok
          ? []
          : v.issues
              .filter((i) => i.path === 'people.filing_status')
              .map((i) => i.message);
      };
    const couple = createControlDraft();
    expect(normalizeScenario(couple)).toMatchObject({
      ok: true,
      value: { people: { filing_status: 'mfs' } },
    });
    couple.people!.filing_status = 'mfj';
    expect(validateScenario(couple, refs).ok).toBe(true);
    const nras = structuredClone(couple);
    nras.people!.A!.us_citizen = false;
    delete nras.people!.A!.us_income_tax_status;
    expect(filingIssues(nras)).toEqual([
      'A joint return needs at least one US citizen',
    ]);
    const solo = withHouseholdSize(createControlDraft(), false);
    const normalizedSolo = normalizeScenario(solo);
    if (!normalizedSolo.ok) throw new Error('solo should normalize');
    expect(normalizedSolo.value.people!.filing_status).toBeUndefined();
    solo.people!.filing_status = 'mfj';
    expect(filingIssues(solo)).toEqual([
      'Only a two-person household can file jointly',
    ]);
    // Removing Person B drops the couple's filing choice.
    expect(
      withHouseholdSize(couple, false).people!.filing_status,
    ).toBeUndefined();
  });
});
