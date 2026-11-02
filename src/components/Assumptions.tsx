import type { ReactNode } from 'react';
import { marketDataLabel } from '../reference/market-data';
import { calibrateChinaFx } from '../reference/fred';
import { SERIES } from '../reference/calibration';
import { normalizeScenario } from '../config/config';
import { createEmptyDraft } from '../config/constructors';
import { SOLVER_TARGETS } from '../model/solver';
import type {
  BrokerageAccountConfig,
  DraftScenario,
  PublicReferenceBundle,
  ScenarioConfig,
  USSeries,
} from '../model/types';
import type { CompletedRun } from '../workers/pool';
import type { MessageKey } from '../i18n/en';
import { enumLabel } from '../i18n/core';
import { number, percent } from './format';
import { useI18n } from '../i18n/context';

const STATUSES = ['single', 'mfs', 'mfj'] as const;
const FIGURES = [
  'std_deduction',
  'ltcg_0_top',
  'ltcg_15_top',
  'cap_loss_limit',
  'niit_threshold',
] as const;
// Schema defaults stand in only when the draft cannot be normalized.
const empty = normalizeScenario(createEmptyDraft());
const DEFAULTS = (empty.ok ? empty.value : {}) as ScenarioConfig;
// Short percentages: 0.1 → 10%, 0.038 → 3.8%.
const pct = (v: number) => `${+(v * 100).toFixed(2)}%`;
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// A section body is one translated string with one list item per line.
function Items({ text }: { text: string }) {
  return (
    <ul>
      {text.split('\n').map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Assumptions({
  references,
  hash,
  projection,
  config,
  run,
}: {
  references: PublicReferenceBundle;
  hash: string;
  projection: unknown;
  /** The normalized draft: its own values plus schema defaults for omissions. */
  config?: DraftScenario;
  run?: CompletedRun;
}) {
  const { t, lang, intlLocale } = useI18n();
  const s = (config ?? DEFAULTS) as ScenarioConfig,
    { market: m, medical: med, people } = s,
    data = references.market_data,
    { us, cn, base_year: year } = references.tax_tables;
  const sampled = references.history.filter(
      (r) => r.year >= m.sample_start && r.year <= m.sample_end,
    ),
    history = sampled.length ? sampled : references.history;
  const money = (v: number, currency: string) =>
      new Intl.NumberFormat(intlLocale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(v),
    usd = (v: number) => money(v, 'USD'),
    home = (v: number) => money(v, people.domicile === 'US' ? 'USD' : 'CNY'),
    amount = (v: number) => number(v, intlLocale),
    state = (on: boolean) =>
      t(on ? 'assumptions.stateOn' : 'assumptions.stateOff'),
    list = (items: string[]) => items.join(t('assumptions.sep')),
    person = (id: 'A' | 'B') => enumLabel(lang, id, `Person ${id}`);
  const column = (k: USSeries) => history.map((r) => r[k]),
    logMean = (k: USSeries) => mean(column(k).map(Math.log1p));
  const members = people.B ? (['A', 'B'] as const) : (['A'] as const),
    brokerage = s.accounts.find((a) => a.type === 'brokerage') as
      BrokerageAccountConfig | undefined,
    ppp = m.fx_mode !== 'drift',
    // Medical growth above the budget's inflation, which follows US CPI for a
    // US domicile and the China CPI mean otherwise.
    base = people.domicile === 'US' ? mean(column('us_cpi')) : m.home_cpi_mean,
    medReal =
      ((1 + base + m.medical_excess_inflation) * (1 + med.age_growth)) /
        (1 + base) -
      1,
    // Yearly log move of the PPP reference (China–US inflation gap plus the
    // real trend) or of the drifting rate.
    fxMove = ppp
      ? Math.log1p(m.home_cpi_mean) - logMean('us_cpi') + m.fx_real_trend
      : m.fx_drift,
    shockAll =
      60 + med.shock_prob_doubling_years * Math.log2(1 / med.shock_prob_at_60);
  const vars: Record<string, string | number> = {
    year,
    label: marketDataLabel(references, lang),
    sampleStart: history[0].year,
    sampleEnd: history.at(-1)!.year,
    rows: history.length,
    maxAge: s.simulation.max_age,
    seed: s.simulation.seed,
    block: m.block_mean_years,
    shift: pct(m.outlook_shift),
    stocksGeo: percent(Math.expm1(logMean('us_stocks'))),
    usCpi: percent(Math.expm1(logMean('us_cpi'))),
    cpiMean: pct(m.home_cpi_mean),
    phi: pct(m.home_cpi_phi),
    cpiSigma: pct(m.home_cpi_sigma),
    cpiStart: pct(m.home_cpi_start),
    medExcess: pct(m.medical_excess_inflation),
    ageGrowth: pct(med.age_growth),
    medReal: percent(medReal),
    med30: ((1 + medReal) ** 30).toFixed(1),
    shockState: state(med.shock_enabled),
    shockProb: pct(med.shock_prob_at_60),
    doubling: med.shock_prob_doubling_years,
    shockAll: Number.isFinite(shockAll) ? Math.ceil(shockAll) : '—',
    shockSize: home(med.shock_median),
    careState: state(med.late_life_care.enabled),
    careMonthly: home(med.late_life_care.monthly),
    careAge: med.late_life_care.start_age,
    careGrowth: pct(med.late_life_care.real_growth),
    flexState: state(s.budget.flex_enabled),
    raise: pct(s.budget.flex_raise),
    cut: pct(s.budget.flex_cut),
    fxMode: enumLabel(lang, m.fx_mode, ppp ? 'PPP' : 'Drift'),
    spot: amount(m.fx_spot),
    fair: amount(m.fx_fair_value),
    fx30: ((ppp ? m.fx_fair_value : m.fx_spot) * Math.exp(30 * fxMove)).toFixed(
      2,
    ),
    spread: pct(m.fx_spread),
    trend: pct(m.fx_real_trend),
    adjust: pct(m.fx_adjust_speed),
    fxSigma: pct(m.fx_sigma),
    drift: pct(m.fx_drift),
    quota: usd(m.fx_quota_usd_per_person),
    stockYield: pct(m.income_yield_us_stocks),
    bondYield: pct(m.income_yield_us_bonds),
    shareA: pct(people.B ? (brokerage?.share_A ?? 0.5) : 1),
    saleState: state(s.withdrawals.last_resort_property_sale),
    domicile: people.domicile
      ? enumLabel(lang, people.domicile, people.domicile)
      : '—',
    depYears: us.depreciation_years,
    penalty: pct(us.early_penalty),
    niitRate: pct(us.niit_rate),
    passive: usd(us.passive_allowance),
    phaseLo: usd(us.passive_phaseout[0]),
    phaseHi: usd(us.passive_phaseout[1]),
    rmdBefore: us.rmd_start_age.before_1960,
    rmdFrom: us.rmd_start_age.from_1960,
    d72: us.uniform_lifetime['72'],
    d120: us.uniform_lifetime['120'],
    ltcg0: pct(us.ltcg_rates[0]),
    ltcg15: pct(us.ltcg_rates[1]),
    ltcg20: pct(us.ltcg_rates[2]),
    nraDiv: pct(us.nra.dividends),
    nraGains: pct(us.nra.cap_gains),
    nraPension: pct(us.nra.own_pension),
    cnRate: pct(cn.flat_rate),
    rentShare: pct(1 - cn.rent_deduction),
    targets: SOLVER_TARGETS.map(pct).join(' / '),
  };
  // Lines that depend on the configuration's choices and entities.
  vars.fxKey = t(ppp ? 'assumptions.keyFxPpp' : 'assumptions.keyFxDrift', vars);
  vars.pensions = t('assumptions.pensionConfig', {
    list: list(
      members.map((id) => {
        const p = people[id]!.pension;
        return p.annual > 0
          ? t('assumptions.pensionOf', {
              person: person(id),
              amount: usd(p.annual),
              age: p.start_age,
              cola: t(p.cola ? 'assumptions.colaOn' : 'assumptions.colaOff'),
            })
          : t('assumptions.pensionNone', { person: person(id) });
      }),
    ),
  });
  vars.properties = s.properties.length
    ? t('assumptions.propertyConfig', {
        list: list(
          s.properties.map((p) =>
            t('assumptions.propertyOf', {
              name: p.label || p.id || '—',
              strategy:
                p.strategy === 'sell_year'
                  ? t('assumptions.soldIn', { year: p.sell_year })
                  : t('assumptions.held'),
              land: pct(p.land_share),
              cost: pct(p.selling_cost),
              growth: pct(p.rent_real_growth),
            }),
          ),
        ),
      })
    : t('assumptions.propertyNone');
  vars.household = t('assumptions.householdConfig', {
    people: list(
      members.map((id) =>
        t(
          people[id]!.us_citizen
            ? 'assumptions.citizen'
            : 'assumptions.noncitizen',
          { person: person(id) },
        ),
      ),
    ),
    filing: people.B
      ? enumLabel(
          lang,
          people.filing_status ?? 'mfs',
          people.filing_status ?? 'mfs',
        )
      : t('assumptions.single'),
  });
  const section = (title: MessageKey, items: MessageKey, extra?: ReactNode) => (
    <>
      <h3>{t(title)}</h3>
      <Items text={t(items, vars)} />
      {extra}
    </>
  );
  const byStatus = (title: MessageKey) => (
    <thead>
      <tr>
        <th scope="col">{t(title)}</th>
        {STATUSES.map((s) => (
          <th scope="col" key={s}>
            {t(`assumptions.${s}` as const)}
          </th>
        ))}
      </tr>
    </thead>
  );
  return (
    <section className="panel assumptions">
      <h2>{t('assumptions.title')}</h2>
      <p>{t('assumptions.intro', vars)}</p>
      <h3>{t('assumptions.keyTitle')}</h3>
      <p>{t('assumptions.keyNote')}</p>
      <Items text={t('assumptions.keyItems', vars)} />
      {section('assumptions.scopeTitle', 'assumptions.scopeItems')}
      {section(
        'assumptions.marketTitle',
        'assumptions.marketItems',
        <div className="table-scroll">
          <table>
            <caption>{t('assumptions.historyCaption', vars)}</caption>
            <thead>
              <tr>
                <th scope="col">{t('assumptions.series')}</th>
                <th scope="col">{t('assumptions.arithmetic')}</th>
                <th scope="col">{t('assumptions.geometric')}</th>
              </tr>
            </thead>
            <tbody>
              {SERIES.map((k) => (
                <tr key={k}>
                  <td>{t(`assumptions.${k}` as const)}</td>
                  <td>{percent(mean(column(k)))}</td>
                  <td>{percent(Math.expm1(logMean(k)))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )}
      {data && (
        <details>
          <summary>{t('assumptions.sourcesTitle')}</summary>
          <p>{t('assumptions.fetched', { date: data.fetched_at })}</p>
          <ul>
            {data.sources.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.id}
                </a>{' '}
                {t('assumptions.rawSha')} <code>{s.sha256}</code>
              </li>
            ))}
          </ul>
          <pre>
            {JSON.stringify(
              calibrateChinaFx(data.china_cpi, data.usd_cny),
              null,
              2,
            )}
          </pre>
        </details>
      )}
      {projection !== undefined && (
        <pre>{JSON.stringify(projection, null, 2)}</pre>
      )}
      {section('assumptions.fxTitle', 'assumptions.fxItems')}
      {section('assumptions.healthTitle', 'assumptions.healthItems')}
      {section('assumptions.pensionTitle', 'assumptions.pensionItems')}
      {section('assumptions.accountsTitle', 'assumptions.accountsItems')}
      {section(
        'assumptions.accessTitle',
        'assumptions.accessItems',
        <details>
          <summary>{t('assumptions.rmdTable')}</summary>
          <p>
            {Object.entries(us.uniform_lifetime)
              .map(([age, f]) => `${age === '120' ? '120+' : age}: ${f}`)
              .join(' · ')}
          </p>
        </details>,
      )}
      {section('assumptions.propertyTitle', 'assumptions.propertyItems')}
      {section(
        'assumptions.usTaxTitle',
        'assumptions.usTaxItems',
        <>
          <div className="table-scroll">
            <table>
              <caption>{t('assumptions.bracketsCaption', vars)}</caption>
              {byStatus('assumptions.rate')}
              <tbody>
                {us.rates.map((rate, i) => (
                  <tr key={rate}>
                    <td>{pct(rate)}</td>
                    {STATUSES.map((s) => (
                      <td key={s}>{amount(us.brackets[s][i])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-scroll">
            <table>
              <caption>{t('assumptions.figuresCaption', vars)}</caption>
              {byStatus('assumptions.item')}
              <tbody>
                {FIGURES.map((k) => (
                  <tr key={k}>
                    <td>{t(`assumptions.${k}` as const, vars)}</td>
                    {STATUSES.map((s) => (
                      <td key={s}>{amount(us[k][s])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>,
      )}
      {section('assumptions.nraTitle', 'assumptions.nraItems')}
      {section('assumptions.filingTitle', 'assumptions.filingItems')}
      {section('assumptions.chinaTitle', 'assumptions.chinaItems')}
      {section('assumptions.timingTitle', 'assumptions.timingItems')}
      {section('assumptions.stopTitle', 'assumptions.stopItems')}
      <details>
        <summary>
          {t('assumptions.registry', {
            open: references.sources.filter((s) => s.status === 'unverified')
              .length,
          })}
        </summary>
        <ul>
          {references.sources.map((s) => (
            <li key={s.id}>
              <code>{s.id}</code> — {s.status}
            </li>
          ))}
        </ul>
      </details>
      <h3>{t('assumptions.snapshot')}</h3>
      <p>
        {t('assumptions.configHash')}{' '}
        <code data-testid="draft-hash">{hash}</code>
      </p>
      {run && <pre>{JSON.stringify(run.request.manifest, null, 2)}</pre>}
    </section>
  );
}
