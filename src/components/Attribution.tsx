import { useMemo, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import type { CompletedRun } from '../workers/pool';
import { CanceledRun } from '../workers/pool';
import type { BrokerageAccountConfig, ScenarioConfig } from '../model/types';
import { withAttribution } from '../model/solver';
import Chart, { chartBase } from './Chart';
import { percent } from './format';
import { useRerun } from './useRerun';
import { useI18n } from '../i18n/context';
import { enumLabel } from '../i18n/core';

const SHARES = [0, 0.25, 0.5, 0.75, 1];
const FILINGS = ['mfs', 'mfj'] as const;
type Filing = (typeof FILINGS)[number];
// A categorical pair checked with the dataviz palette validator (chroma,
// colorblind separation and contrast on the white card).
const COLORS: Record<Filing, string> = { mfs: '#008571', mfj: '#b45309' };

// Success rate across Person A's share of the liquid assets under both US
// filing options, on the main run's market paths. The main results keep the
// user's own setting.
export default function Attribution({ run }: { run: CompletedRun }) {
  const { t, lang } = useI18n();
  const base = run.request.scenario as ScenarioConfig,
    userShare = (base.accounts[0] as BrokerageAccountConfig).share_A,
    userFiling: Filing = base.people.filing_status ?? 'mfs',
    shares = [...new Set([...SHARES, userShare])].sort((a, b) => a - b),
    key = (f: Filing, x: number) => `${f}:${x}`,
    mine = key(userFiling, userShare);
  const [status, setStatus] = useState<
    'idle' | 'running' | 'done' | 'cancelled' | 'error'
  >('idle');
  // The main run already measured the user's own setting.
  const [rates, setRates] = useState<Record<string, number>>({
    [mine]: run.aggregate.success_probability,
  });
  const { evaluate, cancel } = useRerun(run);
  const total = FILINGS.length * shares.length - 1,
    done = Object.keys(rates).length - 1;
  const compare = async () => {
    const found = { [mine]: run.aggregate.success_probability };
    setRates({ ...found });
    setStatus('running');
    try {
      for (const f of [userFiling, ...FILINGS.filter((x) => x !== userFiling)])
        for (const x of shares)
          if (!(key(f, x) in found)) {
            found[key(f, x)] = await evaluate(withAttribution(base, x, f));
            setRates({ ...found });
          }
      setStatus('done');
    } catch (e) {
      setStatus(e instanceof CanceledRun ? 'cancelled' : 'error');
    }
  };
  const filingLabel = (f: Filing) => enumLabel(lang, f, f),
    shareLabel = (x: number) => percent(x, 0);
  // Ties favor the user's filing, then the share nearest theirs.
  const best =
    status === 'done'
      ? FILINGS.flatMap((f) =>
          shares.map((x) => ({ f, x, rate: rates[key(f, x)] })),
        ).sort(
          (a, b) =>
            b.rate - a.rate ||
            Number(b.f === userFiling) - Number(a.f === userFiling) ||
            Math.abs(a.x - userShare) - Math.abs(b.x - userShare),
        )[0]
      : undefined;
  const option = useMemo<EChartsCoreOption>(
    () => ({
      ...chartBase,
      grid: { left: 55, right: 24, top: 30, bottom: 70 },
      legend: { bottom: 0, textStyle: { fontSize: 11 } },
      tooltip: {
        trigger: 'axis',
        valueFormatter: (v: number) => percent(v),
      },
      xAxis: {
        ...chartBase.xAxis,
        type: 'value',
        min: 0,
        max: 1,
        interval: 0.25,
        name: t('attribution.axis'),
        nameLocation: 'middle',
        nameGap: 28,
        nameTextStyle: { color: '#697873' },
        splitLine: { show: false },
        axisLabel: {
          ...chartBase.xAxis.axisLabel,
          formatter: (v: number) => shareLabel(v),
        },
      },
      yAxis: {
        ...chartBase.yAxis,
        scale: true,
        axisLabel: {
          ...chartBase.yAxis.axisLabel,
          formatter: (v: number) => percent(v, 0),
        },
      },
      series: FILINGS.map((f) => ({
        name: filingLabel(f),
        type: 'line',
        // The user's filing draws on top, so its marker stays visible.
        z: f === userFiling ? 3 : 2,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: COLORS[f], width: 2 },
        itemStyle: { color: COLORS[f], borderColor: '#fff', borderWidth: 2 },
        // Only the user's own setting carries a direct label.
        data: shares.map((x) =>
          key(f, x) === mine
            ? {
                value: [x, rates[key(f, x)]],
                symbolSize: 14,
                label: {
                  show: true,
                  position: 'top',
                  color: '#253d36',
                  formatter: t('attribution.you'),
                },
              }
            : [x, rates[key(f, x)]],
        ),
      })),
    }),
    [rates, lang],
  );
  return (
    <article className="chart-card" data-testid="attribution">
      <h3>{t('attribution.title')}</h3>
      <p>
        {t('attribution.hint', {
          share: shareLabel(userShare),
          filing: filingLabel(userFiling),
        })}
      </p>
      {status === 'done' && (
        <Chart option={option} label={t('attribution.chart')} />
      )}
      {best && (
        <p>
          {key(best.f, best.x) === mine
            ? t('attribution.bestYours', { rate: percent(best.rate) })
            : t('attribution.best', {
                share: shareLabel(best.x),
                filing: filingLabel(best.f),
                rate: percent(best.rate),
                mine: percent(rates[mine]),
              })}
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th>{t('attribution.shareA')}</th>
            {FILINGS.map((f) => (
              <th key={f}>{filingLabel(f)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shares.map((x) => (
            <tr key={x} data-share={x}>
              <td>{shareLabel(x)}</td>
              {FILINGS.map((f) => (
                <td key={f} data-filing={f}>
                  {key(f, x) === mine ? (
                    <strong>{percent(rates[mine])}</strong>
                  ) : (
                    percent(rates[key(f, x)])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="toolbar solver-actions">
        {status === 'running' ? (
          <button type="button" className="secondary" onClick={cancel}>
            {t('attribution.cancel')}
          </button>
        ) : (
          <button type="button" className="secondary" onClick={compare}>
            {t('attribution.compare')}
          </button>
        )}
        {status === 'running' && (
          <span className="muted">
            {t('attribution.running', { done: done + 1, total })}
          </span>
        )}
        {status === 'error' && (
          <span className="muted">{t('attribution.error')}</span>
        )}
      </div>
    </article>
  );
}
