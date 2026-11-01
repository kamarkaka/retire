import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { startReplay, type CompletedRun } from '../workers/pool';
import type { DetailedReplay } from '../model/engine';
import type { IncomeLedger, PersonId, ScenarioConfig } from '../model/types';
import { chinaApplies, filesJointly } from '../model/tax';
import { combinedIncome } from '../model/accounts';
import { ledgerValue } from '../model/ledger-report';
import { downloadLocal, ledgerCsv, plainData } from '../config/downloads';
import { number } from './format';
import { pretty } from './Builder';
import { useI18n } from '../i18n/context';
import { labelFor } from '../i18n/core';
function selectedFieldsFor(
  usDomicile: boolean,
  twoPeople: boolean,
  flexEnabled: boolean,
  chinaTaxed: boolean,
): string[] {
  return [
    'year',
    'age_A',
    ...(twoPeople ? ['age_B'] : []),
    'starting_net_worth_usd',
    ...(flexEnabled ? ['spend_mult'] : []),
    'spend_excluding_medical_cny',
    usDomicile ? 'medical_total_usd' : 'medical_total_cny',
    'annual_investment_return',
    ...(usDomicile ? [] : ['fx']),
    ...(twoPeople ? ['tax_us_total'] : ['tax_us_A']),
    ...(chinaTaxed ? [twoPeople ? 'tax_cn_total' : 'tax_cn_A'] : []),
    'net_worth_usd_real',
  ];
}
const labels: Record<string, string> = {
  starting_net_worth_usd: 'Starting net worth USD',
  spend_mult: 'Spending multiplier',
  starting_liquid_usd: 'Starting liquid USD',
  starting_net_worth_cny: 'Starting net worth CNY',
  spend_excluding_medical_cny: 'Spend CNY (excluding medical)',
  medical_total_cny: 'Medical CNY',
  medical_total_usd: 'Medical USD',
  annual_investment_return: 'Overall annual investment return',
  spend_cny: 'Ordinary spend CNY',
  medical_cny: 'Medical CNY',
  portfolio_return: 'USD portfolio return',
  tax_us_A: 'US income tax A',
  tax_cn_A: 'China income tax A',
  tax_us_total: 'US income tax (total)',
  tax_cn_total: 'China income tax (total)',
  liquid_usd: 'Ending liquid USD',
  net_worth_cny_real: 'Ending net worth CNY (today’s money)',
  net_worth_usd_real: 'Ending net worth USD (today’s money)',
};
const nonMoneyFields = new Set([
  'year',
  'age_A',
  'age_B',
  'fx',
  'home_index',
  'usd_index',
  'forced_sale',
  'sale_failed',
  'fx_quota_flag',
]);
const wholeMoneyCache: Record<string, Intl.NumberFormat> = {};
function money(value: number, locale: string): string {
  const wholeMoney = (wholeMoneyCache[locale] ??= new Intl.NumberFormat(
    locale,
    { maximumFractionDigits: 0 },
  ));
  return Number.isFinite(value)
    ? wholeMoney.format(Math.abs(value) < 0.5 ? 0 : value)
    : '—';
}
function pct(value: number): string {
  return Number.isFinite(value) ? `${(value * 100).toFixed(2)}%` : '—';
}
function displayValue(field: string, value: number, locale: string): string {
  if (field === 'annual_investment_return' || field === 'portfolio_return')
    return pct(value);
  if (field === 'spend_mult')
    return Number.isFinite(value) ? `×${value.toFixed(2)}` : '—';
  if (nonMoneyFields.has(field)) return number(value, locale);
  return money(value, locale);
}
function num(value: unknown): number {
  return typeof value === 'number' ? value : NaN;
}
function rate(tax: number, base: number): number {
  return base !== 0 ? tax / base : NaN;
}
function YearModal({
  run,
  replay,
  ti,
  onClose,
}: {
  run: CompletedRun;
  replay: DetailedReplay;
  ti: number;
  onClose: () => void;
}) {
  const { t, intlLocale } = useI18n();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const detail = replay.years[ti],
    scenario = run.request.scenario,
    members: PersonId[] = scenario.people.B ? ['A', 'B'] : ['A'],
    taxed = members.filter((id) =>
      chinaApplies(scenario as ScenarioConfig, id, ti),
    );
  const isResident = (id: PersonId) =>
    scenario.people[id]!.us_income_tax_status === 'resident';
  // A joint return has one AGI and one tax table; separate returns have one
  // per person.
  const usReturns: {
    id?: PersonId;
    d: Record<string, unknown>;
    income: IncomeLedger;
    resident: boolean;
  }[] = filesJointly(scenario as ScenarioConfig)
    ? [
        {
          d: (detail.tax_detail.joint ?? {}) as Record<string, unknown>,
          income: combinedIncome(detail.income.A, detail.income.B),
          resident: true,
        },
      ]
    : members.map((id) => ({
        id,
        d: (detail.tax_detail[id] ?? {}) as Record<string, unknown>,
        income: detail.income[id],
        resident: isResident(id),
      }));
  const residents = usReturns.filter((r) => r.resident);
  // Per-resident AGI parts. rentalOther is the ordinary-income residual:
  // rental received after passive limits plus property gains minus released
  // amounts, which the engine does not retain separately.
  const agiParts = (d: Record<string, unknown>, income: IncomeLedger) => {
    const interest = income.interest_us,
      pensions = income.trad_own,
      pensionIncome = income.pension,
      qd = income.dividends,
      lt = num(d.lt_gain),
      lossDed = num(d.loss_deduction),
      agi = num(d.agi);
    return {
      interest,
      pensions,
      pensionIncome,
      qd,
      lt,
      lossDed,
      agi,
      rentalOther:
        agi + lossDed - qd - lt - interest - pensions - pensionIncome,
    };
  };
  const fxOpen = replay.market.fx[ti],
    fxClose = ledgerValue(replay, ti, 'fx'),
    usdClose = ledgerValue(replay, ti, 'usd_index');
  const gains = detail.investment_gain,
    gainTotal = gains.us_stocks + gains.us_bonds + gains.usd_cash,
    opening = detail.investment_opening,
    baseTotal = opening.us_stocks + opening.us_bonds + opening.usd_cash,
    taxNow = detail.investment_taxable,
    stockPriceGain = gains.us_stocks - taxNow.us_stocks,
    stockPriceReturn =
      opening.us_stocks !== 0 ? stockPriceGain / opening.us_stocks : NaN,
    realized = detail.income.A.cap_gain + detail.income.B.cap_gain,
    taxTotal = taxNow.us_stocks + taxNow.us_bonds + taxNow.usd_cash + realized;
  const equityClose = ledgerValue(replay, ti, 'property_equity_usd'),
    equityOpen =
      detail.report.starting_net_worth_cny / fxOpen -
      detail.report.starting_liquid_usd,
    propChange = equityClose - equityOpen;
  const endUsd = ledgerValue(replay, ti, 'liquid_usd') + equityClose;
  const outflows =
    detail.report.starting_liquid_usd + gainTotal + propChange - endUsd;
  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={t('modal.title', { year: detail.year })}
        data-testid="year-modal"
        style={{ maxWidth: 720 }}
      >
        <div className="section-title">
          <div>
            <h2>{t('modal.title', { year: detail.year })}</h2>
          </div>
          <button className="secondary" onClick={onClose}>
            {t('modal.close')}
          </button>
        </div>
        <h3>{t('modal.investment')}</h3>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>{t('modal.base')}</th>
              <th>{t('modal.return')}</th>
              <th>{t('modal.gain')}</th>
              <th>{t('modal.taxableNow')}</th>
              <th>{t('modal.deferred')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('modal.stocks')}</td>
              <td>{money(opening.us_stocks, intlLocale)}</td>
              <td>{pct(stockPriceReturn)}</td>
              <td>{money(stockPriceGain, intlLocale)}</td>
              <td>{money(0, intlLocale)}</td>
              <td>{money(stockPriceGain, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.dividends')}</td>
              <td>—</td>
              <td></td>
              <td>{money(taxNow.us_stocks, intlLocale)}</td>
              <td>{money(taxNow.us_stocks, intlLocale)}</td>
              <td>{money(0, intlLocale)}</td>
            </tr>
            {(
              [
                ['modal.bonds', 'us_bonds'],
                ['modal.cash', 'usd_cash'],
              ] as const
            ).map(([key, asset]) => (
              <tr key={asset}>
                <td>{t(key)}</td>
                <td>{money(opening[asset], intlLocale)}</td>
                <td>{pct(replay.market[asset][ti])}</td>
                <td>{money(gains[asset], intlLocale)}</td>
                <td>{money(taxNow[asset], intlLocale)}</td>
                <td>{money(gains[asset] - taxNow[asset], intlLocale)}</td>
              </tr>
            ))}
            <tr>
              <td>{t('modal.realized')}</td>
              <td>—</td>
              <td></td>
              <td>—</td>
              <td>{money(realized, intlLocale)}</td>
              <td>—</td>
            </tr>
            <tr>
              <td>
                <strong>{t('modal.total')}</strong>
              </td>
              <td>
                <strong>{money(baseTotal, intlLocale)}</strong>
              </td>
              <td></td>
              <td>
                <strong>{money(gainTotal, intlLocale)}</strong>
              </td>
              <td>
                <strong>{money(taxTotal, intlLocale)}</strong>
              </td>
              <td>
                <strong>
                  {money(gainTotal - taxTotal + realized, intlLocale)}
                </strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="ledger-explanation">{t('modal.householdNote')}</p>
        {residents.length > 0 && (
          <>
            <h3>{t('modal.agiTitle')}</h3>
            {residents.map(({ id, d, income }) => {
              const {
                interest,
                pensions,
                pensionIncome,
                qd,
                lt,
                lossDed,
                agi,
                rentalOther,
              } = agiParts(d, income);
              return (
                <div key={id ?? 'joint'}>
                  <h4>
                    {id ? t('modal.person', { id }) : t('modal.jointReturn')}
                  </h4>
                  <table>
                    <tbody>
                      <tr>
                        <td>{t('modal.interest')}</td>
                        <td>{money(interest, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.pension')}</td>
                        <td>{money(pensions, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.pensionIncome')}</td>
                        <td>{money(pensionIncome, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.rentalOther')}</td>
                        <td>{money(rentalOther, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.lossDeduction')}</td>
                        <td>{money(-lossDed, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.qd')}</td>
                        <td>{money(qd, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>{t('modal.ltGains')}</td>
                        <td>{money(lt, intlLocale)}</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>{t('modal.agi')}</strong>
                        </td>
                        <td>
                          <strong>{money(agi, intlLocale)}</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              );
            })}
          </>
        )}
        <h3>{t('modal.usTax')}</h3>
        {usReturns.map(({ id, d, income, resident }) => {
          const ownPension = income.trad_own + income.pension,
            pensionShare = (base: number) =>
              ownPension > 0 ? (num(d.pension_tax) * base) / ownPension : 0;
          return (
            <div key={id ?? 'joint'}>
              <h4>
                {id
                  ? `${t('modal.person', { id })} · ${t(
                      resident ? 'modal.resident' : 'modal.nonresident',
                    )}`
                  : t('modal.jointReturn')}
              </h4>
              {resident ? (
                <table>
                  <tbody>
                    <tr>
                      <td>{t('modal.agi')}</td>
                      <td>{money(num(d.agi), intlLocale)}</td>
                    </tr>
                    <tr>
                      <td>{t('modal.deduction')}</td>
                      <td>{money(num(d.deduction), intlLocale)}</td>
                    </tr>
                    <tr>
                      <td>{t('modal.taxable')}</td>
                      <td>
                        <strong>{money(num(d.ti), intlLocale)}</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>{t('modal.incomeTax')}</td>
                      <td>{money(num(d.income_tax), intlLocale)}</td>
                    </tr>
                    <tr>
                      <td>{t('modal.niit')}</td>
                      <td>{money(num(d.niit), intlLocale)}</td>
                    </tr>
                    <tr>
                      <td>{t('modal.penalty')}</td>
                      <td>{money(num(d.penalty), intlLocale)}</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>{t('modal.totalTax')}</strong>
                      </td>
                      <td>
                        <strong>
                          {money(
                            num(d.income_tax) + num(d.niit) + num(d.penalty),
                            intlLocale,
                          )}
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>{t('modal.effRate')}</td>
                      <td>
                        {pct(
                          rate(
                            num(d.income_tax) + num(d.niit) + num(d.penalty),
                            num(d.ti),
                          ),
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th></th>
                      <th>{t('modal.base')}</th>
                      <th>{t('modal.rate')}</th>
                      <th>{t('modal.tax')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        [
                          'modal.rentalProp',
                          income.rental_net +
                            income.ordinary_property_gain -
                            num(d.ordinary_loss_deduction) +
                            num(d.lt_gain),
                          num(d.rental_tax),
                        ],
                        [
                          'modal.dividends',
                          income.dividends,
                          num(d.dividend_tax),
                        ],
                        // One flat NRA rate taxes distributions and pension
                        // income together; split its tax by base.
                        [
                          'modal.pension',
                          income.trad_own,
                          pensionShare(income.trad_own),
                        ],
                        [
                          'modal.pensionIncome',
                          income.pension,
                          pensionShare(income.pension),
                        ],
                        [
                          'modal.securities',
                          Math.max(0, income.cap_gain),
                          num(d.security_tax),
                        ],
                        ['modal.penalty', income.early_trad, num(d.penalty)],
                      ] as const
                    ).map(([key, base, tax]) => (
                      <tr key={key}>
                        <td>{t(key)}</td>
                        <td>{money(base, intlLocale)}</td>
                        <td>{pct(rate(tax, base))}</td>
                        <td>{money(tax, intlLocale)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td>
                        <strong>{t('modal.totalTax')}</strong>
                      </td>
                      <td></td>
                      <td></td>
                      <td>
                        <strong>{money(num(d.total), intlLocale)}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          );
        })}
        {taxed.map((id) => {
          const raw = (detail.tax_detail[`${id}_china`] ?? {}) as Record<
              string,
              unknown
            >,
            income = detail.income[id],
            due = ledgerValue(replay, ti, `tax_cn_${id}`),
            before = num(raw.before_credit);
          return (
            <div key={id}>
              <h3>
                {t('modal.cnTax')} · {t('modal.person', { id })}
              </h3>
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>{t('modal.base')}</th>
                    <th>{t('modal.rate')}</th>
                    <th>{t('modal.tax')}</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      [
                        'modal.dividends',
                        income.dividends * fxOpen,
                        num(raw.dividend_tax),
                      ],
                      [
                        'modal.interest',
                        income.interest_us * fxOpen,
                        num(raw.interest_tax),
                      ],
                      [
                        'modal.rent',
                        income.rent_gross * fxOpen,
                        num(raw.rent_tax),
                      ],
                      [
                        'modal.securities',
                        Math.max(0, income.cap_gain) * fxOpen,
                        num(raw.securities_tax),
                      ],
                      [
                        'modal.property',
                        Math.max(0, income.property_gain_cny),
                        num(raw.property_tax),
                      ],
                    ] as const
                  ).map(([key, base, tax]) => (
                    <tr key={key}>
                      <td>{t(key)}</td>
                      <td>{money(base, intlLocale)}</td>
                      <td>{pct(rate(tax, base))}</td>
                      <td>{money(tax, intlLocale)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>{t('modal.beforeCredit')}</td>
                    <td></td>
                    <td></td>
                    <td>{money(before, intlLocale)}</td>
                  </tr>
                  <tr>
                    <td>{t('modal.credit')}</td>
                    <td></td>
                    <td></td>
                    <td>{money(before - due, intlLocale)}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>{t('modal.due')}</strong>
                    </td>
                    <td></td>
                    <td></td>
                    <td>
                      <strong>{money(due, intlLocale)}</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          );
        })}
        <h3>{t('modal.walk')}</h3>
        <table>
          <tbody>
            <tr>
              <td>{t('modal.start')}</td>
              <td>{money(detail.report.starting_liquid_usd, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.stocks')}</td>
              <td>{money(stockPriceGain, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.dividends')}</td>
              <td>{money(taxNow.us_stocks, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.bonds')}</td>
              <td>{money(gains.us_bonds, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.cash')}</td>
              <td>{money(gains.usd_cash, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.propChange')}</td>
              <td>{money(propChange, intlLocale)}</td>
            </tr>
            <tr>
              <td>{t('modal.outflows')}</td>
              <td>{money(-outflows, intlLocale)}</td>
            </tr>
            <tr>
              <td>
                <strong>{t('modal.endUsd')}</strong>
              </td>
              <td>
                <strong>{money(endUsd, intlLocale)}</strong>
              </td>
            </tr>
            <tr>
              <td>{t('modal.viaFx', { fx: number(fxClose, intlLocale) })}</td>
              <td>{money(endUsd * fxClose, intlLocale)}</td>
            </tr>
            <tr>
              <td>
                <strong>{t('modal.endCny')}</strong>
              </td>
              <td>
                <strong>
                  {money(ledgerValue(replay, ti, 'net_worth_cny'), intlLocale)}
                </strong>
              </td>
            </tr>
            <tr>
              <td>
                {t('modal.viaIndex', { index: number(usdClose, intlLocale) })}
              </td>
              <td>{money(endUsd / usdClose, intlLocale)}</td>
            </tr>
            <tr>
              <td>
                <strong>{t('modal.endReal')}</strong>
              </td>
              <td>
                <strong>
                  {money(
                    ledgerValue(replay, ti, 'net_worth_usd_real'),
                    intlLocale,
                  )}
                </strong>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
export default function Ledger({ run }: { run: CompletedRun }) {
  const { t, lang, intlLocale } = useI18n();
  const [path, setPath] = useState(run.aggregate.representative_paths.median),
    [replay, setReplay] = useState<DetailedReplay>(),
    [error, setError] = useState(''),
    [selected, setSelected] = useState(0),
    [loading, setLoading] = useState(true),
    [modalYear, setModalYear] = useState<number | null>(null);
  useEffect(() => {
    let active = true;
    // Keep the previous replay on screen while the new path loads so the
    // toolbar and table do not unmount and flicker on every switch.
    setLoading(true);
    setModalYear(null);
    setError('');
    let job: ReturnType<typeof startReplay> | undefined;
    try {
      job = startReplay(run, run.references, path);
      void job.promise.then(
        (r) => {
          if (active) {
            setReplay(r);
            setSelected(0);
            setLoading(false);
          }
        },
        (e) => {
          if (active) {
            setReplay(undefined);
            setError(e.message);
            setLoading(false);
          }
        },
      );
    } catch (e) {
      setReplay(undefined);
      setError(e instanceof Error ? e.message : String(e));
      setLoading(false);
    }
    return () => {
      active = false;
      job?.cancel();
    };
  }, [run, path]);
  const usDomicile = run.request.scenario.people.domicile === 'US',
    twoPeople = run.request.scenario.people.B !== undefined,
    flexEnabled = run.request.scenario.budget.flex_enabled === true,
    // US citizens keep the six-year exemption, so China may tax nobody.
    chinaTaxed = (['A', 'B'] as const).some(
      (id) =>
        run.request.scenario.people[id] &&
        chinaApplies(run.request.scenario as ScenarioConfig, id, 0),
    );
  const segKeys = ['worst', 'p10', 'median'] as const,
    segIndex = segKeys.findIndex(
      (k) => run.aggregate.representative_paths[k] === path,
    );
  const segGroup = useRef<HTMLDivElement>(null),
    [segThumb, setSegThumb] = useState({ left: 0, width: 0 }),
    [segWidth, setSegWidth] = useState(0);
  // Size every button to the widest label so none overflow, then align the
  // sliding thumb to the active button. Re-measure on every render and on
  // any resize, since layout can shift without a re-render.
  useLayoutEffect(() => {
    const group = segGroup.current;
    if (!group) return;
    const measure = () => {
      const buttons = [...group.querySelectorAll('button')],
        widest = Math.max(0, ...buttons.map((b) => b.scrollWidth));
      setSegWidth((prev) => (prev === widest || widest === 0 ? prev : widest));
      const active = group.querySelector('button.active');
      if (!active) return;
      const g = group.getBoundingClientRect(),
        b = active.getBoundingClientRect();
      setSegThumb((prev) =>
        prev.left === b.left - g.left && prev.width === b.width
          ? prev
          : { left: b.left - g.left, width: b.width },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(group);
    for (const button of group.querySelectorAll('button')) ro.observe(button);
    return () => ro.disconnect();
  });
  const fields = selectedFieldsFor(
      usDomicile,
      twoPeople,
      flexEnabled,
      chinaTaxed,
    ),
    detail = replay?.years[selected],
    rows = replay?.years.length ?? 0;
  // Derived USD columns divide the CNY report by the year's opening FX.
  const cellValue = (ti: number, f: string): number => {
    if (!replay) return NaN;
    if (f === 'starting_net_worth_usd')
      return (
        ledgerValue(replay, ti, 'starting_net_worth_cny') / replay.market.fx[ti]
      );
    if (f === 'medical_total_usd')
      return (
        ledgerValue(replay, ti, 'medical_total_cny') / replay.market.fx[ti]
      );
    if (f === 'tax_us_total')
      return (
        ledgerValue(replay, ti, 'tax_us_A') +
        ledgerValue(replay, ti, 'tax_us_B')
      );
    if (f === 'tax_cn_total')
      return (
        ledgerValue(replay, ti, 'tax_cn_A') +
        ledgerValue(replay, ti, 'tax_cn_B')
      );
    return ledgerValue(replay, ti, f);
  };
  return (
    <section className="panel ledger-panel" aria-busy={loading}>
      <div className="section-title">
        <div>
          <p className="eyebrow">{t('ledger.eyebrow')}</p>
          <h2>{t('ledger.title')}</h2>
        </div>
        <div className="toolbar">
          <div
            className="seg-group"
            role="group"
            aria-label={t('ledger.pathGroup')}
            ref={segGroup}
          >
            {segKeys.map((k, i) => (
              <button
                key={k}
                type="button"
                className={i === segIndex ? 'active' : ''}
                aria-pressed={i === segIndex}
                disabled={loading}
                style={segWidth > 0 ? { width: segWidth } : undefined}
                onClick={() => setPath(run.aggregate.representative_paths[k])}
              >
                {k === 'p10' ? t('ledger.p10') : labelFor(lang, k, pretty(k))}
              </button>
            ))}
            <span
              className="seg-thumb"
              aria-hidden="true"
              style={
                segIndex >= 0 && segThumb.width > 0
                  ? {
                      opacity: 1,
                      width: segThumb.width,
                      left: segThumb.left,
                    }
                  : { opacity: 0 }
              }
            />
          </div>
          {replay && (
            <>
              <button
                className="secondary"
                disabled={loading}
                onClick={() =>
                  downloadLocal(
                    `retire-path-${path}.csv`,
                    ledgerCsv(run, replay),
                    'text/csv;charset=utf-8',
                  )
                }
              >
                {t('ledger.downloadCsv')}
              </button>
              <button
                className="secondary"
                disabled={loading}
                onClick={() =>
                  downloadLocal(
                    `retire-path-${path}-provenance.json`,
                    JSON.stringify(
                      {
                        manifest: run.request.manifest,
                        replay: plainData(replay),
                      },
                      null,
                      2,
                    ),
                    'application/json',
                  )
                }
              >
                {t('ledger.downloadProv')}
              </button>
            </>
          )}
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {!replay && !error ? (
        <p role="status">{t('ledger.replaying', { path })}</p>
      ) : (
        replay && (
          <>
            <p className="ledger-explanation">{t('ledger.explainer')}</p>
            <div className="table-scroll">
              <table aria-label={t('ledger.table')}>
                <thead>
                  <tr>
                    {fields.map((f) => (
                      <th key={f}>
                        {labelFor(lang, f, labels[f] ?? pretty(f))}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: rows }, (_, ti) => ti).map((ti) => (
                    <tr
                      key={ti}
                      className={selected === ti ? 'selected-row' : ''}
                      onClick={() => {
                        setSelected(ti);
                        setModalYear(ti);
                      }}
                    >
                      {fields.map((f) => {
                        const shocked =
                          (f === 'medical_total_cny' ||
                            f === 'medical_total_usd') &&
                          ledgerValue(replay, ti, 'medical_shock_cny') > 0;
                        return (
                          <td key={f} data-field={f}>
                            {shocked && (
                              <span
                                className="shock-dot"
                                title={t('ledger.shockDot')}
                                aria-label={t('ledger.shockDot')}
                              />
                            )}
                            {displayValue(f, cellValue(ti, f), intlLocale)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="year-detail">
              <h3>
                {t('ledger.yearTitle', {
                  year: detail?.year ?? t('ledger.yearOutside'),
                })}
              </h3>
              {detail ? (
                <>
                  <p>
                    {t('ledger.fxNote', {
                      open: number(replay.market.fx[selected], intlLocale),
                      close: number(replay.market.fx[selected + 1], intlLocale),
                    })}
                  </p>
                  <pre data-testid="year-provenance">
                    {JSON.stringify(
                      {
                        report: detail.report,
                        medical_detail: detail.medical_detail,
                        phases: detail.phases,
                        income: detail.income,
                        accounts: detail.accounts,
                        properties: detail.properties,
                        sales: detail.sales,
                        tax_detail: detail.tax_detail,
                        capital_loss_carryforward:
                          detail.capital_loss_carryforward,
                        closing_memo: detail.terminal,
                      },
                      null,
                      2,
                    )}
                  </pre>
                </>
              ) : (
                <p>{t('ledger.noYear')}</p>
              )}
            </div>
          </>
        )
      )}
      {modalYear !== null && replay && modalYear < replay.years.length && (
        <YearModal
          run={run}
          replay={replay}
          ti={modalYear}
          onClose={() => setModalYear(null)}
        />
      )}
    </section>
  );
}
