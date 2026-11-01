import { useEffect, useState } from 'react';
import type { DraftScenario } from '../model/types';
import { canFileJointly, liquidShareApplies } from '../config/config';
import { GUIDE_MIX, withHouseholdSize } from '../config/constructors';
import NumberInput from './NumberInput';
import { useI18n } from '../i18n/context';
import { enumLabel } from '../i18n/core';

const STEP_KEYS = [
  'tutorial.step.household',
  'tutorial.step.people',
  'tutorial.step.spending',
  'tutorial.step.savings',
  'tutorial.step.retirement',
  'tutorial.step.horizon',
  'tutorial.step.done',
] as const;
const currentYear = new Date().getFullYear();

function assign(
  root: DraftScenario,
  keys: (string | number)[],
  value: unknown,
): DraftScenario {
  const copy = structuredClone(root) as Record<string | number, unknown>;
  let obj = copy;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!obj[key] || typeof obj[key] !== 'object')
      obj[key] = typeof keys[i + 1] === 'number' ? [] : {};
    obj = obj[key] as Record<string | number, unknown>;
  }
  if (value === undefined) delete obj[keys.at(-1)!];
  else obj[keys.at(-1)!] = value;
  return copy as DraftScenario;
}

function Toggle({
  label,
  options,
  value,
  onPick,
}: {
  label: string;
  options: readonly { value: string; label: string }[];
  value: string | undefined;
  onPick: (v: string) => void;
}) {
  return (
    <div className="toolbar toggle-group" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="secondary"
          aria-pressed={value === o.value}
          onClick={() => onPick(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Tutorial({
  draft,
  onChange,
  onExit,
  onFinish,
  step,
  onStep,
}: {
  draft: DraftScenario;
  onChange: (d: DraftScenario) => void;
  onExit: () => void;
  onFinish: () => void;
  step: number;
  onStep: (n: number) => void;
}) {
  const { t, lang, intlLocale } = useI18n();
  const [confirmExit, setConfirmExit] = useState(false);
  const size = draft.people?.B === undefined ? 1 : 2;
  const upsertAccount = (
    base: DraftScenario,
    account: Record<string, unknown>,
  ) => {
    const accounts = [...(base.accounts ?? [])];
    const i = accounts.findIndex(
      (a) =>
        a.name === account.name &&
        (a.type === 'brokerage' ||
          ((a as { owner?: string }).owner ?? 'A') === account.owner),
    );
    if (i >= 0) accounts[i] = { ...accounts[i], ...account };
    else accounts.push(account as never);
    return {
      ...base,
      accounts,
      withdrawals: {
        ...base.withdrawals,
        last_resort_property_sale: false,
      },
    };
  };
  // Person B brings or takes away B's retirement accounts.
  const setSize = (n: number) => onChange(withHouseholdSize(draft, n === 2));
  const setCitizen = (id: 'A' | 'B', citizen: boolean) => {
    // Tax status is derived from citizenship during normalization; two
    // non-citizens cannot file jointly.
    const next = assign(draft, ['people', id, 'us_citizen'], citizen);
    onChange(
      canFileJointly(next)
        ? next
        : assign(next, ['people', 'filing_status'], undefined),
    );
  };
  const setBalance = (balance: number | undefined) =>
    onChange(
      upsertAccount(draft, {
        name: 'brokerage',
        type: 'brokerage',
        balance,
        allocation: { ...GUIDE_MIX },
      }),
    );
  const setRetirement = (
    kind: 'pre_tax' | 'after_tax',
    owner: 'A' | 'B',
    amount: number | undefined,
  ) =>
    onChange(
      upsertAccount(draft, {
        name: kind,
        type: kind,
        owner,
        balance: amount,
        allocation: { ...GUIDE_MIX },
        ...(kind === 'pre_tax' ? { rule_of_55: false } : {}),
      }),
    );
  // Prefill horizon defaults once when the step opens; everything else stays blank until answered.
  useEffect(() => {
    if (step !== 5) return;
    let next = draft;
    if (next.simulation?.start_year === undefined)
      next = assign(next, ['simulation', 'start_year'], currentYear);
    if (next.simulation?.max_age === undefined)
      next = assign(next, ['simulation', 'max_age'], 110);
    if (next !== draft) onChange(next);
  }, [step]);
  // Shocks default to enabled, so opt out explicitly until the user opts in.
  useEffect(() => {
    if (step !== 2) return;
    if (draft.medical?.shock_enabled === undefined)
      onChange(assign(draft, ['medical', 'shock_enabled'], false));
  }, [step]);
  const startYear = draft.simulation?.start_year ?? currentYear;
  const birthOk = (id: 'A' | 'B') => {
    const birth = draft.people?.[id]?.birth_year,
      age = typeof birth === 'number' ? startYear - birth : NaN;
    return Number.isInteger(birth) && age >= 18 && age <= 100;
  };
  const ccy = draft.people?.domicile === 'US' ? 'USD' : 'CNY',
    symbol = ccy === 'USD' ? '$' : '¥',
    annual = draft.budget?.annual,
    medical = draft.budget?.included_health,
    shockOn = draft.medical?.shock_enabled === true,
    shockMedian = draft.medical?.shock_median,
    careOn = draft.medical?.late_life_care?.enabled === true,
    careAge = draft.medical?.late_life_care?.start_age,
    careMonthly = draft.medical?.late_life_care?.monthly;
  const owners = size === 1 ? (['A'] as const) : (['A', 'B'] as const);
  const accountOf = (name: string, owner?: 'A' | 'B') =>
    draft.accounts?.find(
      (a) =>
        a.name === name &&
        (owner === undefined ||
          ((a as { owner?: string }).owner ?? 'A') === owner),
    );
  const balanceOf = (name: string, owner?: 'A' | 'B') =>
    accountOf(name, owner)?.balance;
  const balance = balanceOf('brokerage'),
    split = liquidShareApplies(draft),
    shareA = (accountOf('brokerage') as { share_A?: number } | undefined)
      ?.share_A,
    total = (name: string) =>
      owners.reduce((n, id) => n + (balanceOf(name, id) ?? 0), 0);
  const amountOk = (v: number | undefined) =>
    typeof v === 'number' && Number.isFinite(v) && v >= 0;
  const maxAge = draft.simulation?.max_age;
  const valid = [
    draft.people?.domicile === 'US' || draft.people?.domicile === 'China',
    birthOk('A') && (size === 1 || birthOk('B')),
    typeof annual === 'number' &&
      Number.isFinite(annual) &&
      annual >= 0 &&
      (medical === undefined ||
        (Number.isFinite(medical) && medical >= 0 && medical <= annual)) &&
      (!shockOn || amountOk(shockMedian)) &&
      (!careOn ||
        (Number.isInteger(careAge) &&
          (careAge ?? 0) >= 0 &&
          (careAge ?? 0) <= 200 &&
          amountOk(careMonthly))),
    amountOk(balance) &&
      (!split || shareA === undefined || (shareA >= 0 && shareA <= 1)),
    owners.every(
      (id) =>
        amountOk(balanceOf('pre_tax', id)) &&
        amountOk(balanceOf('after_tax', id)),
    ),
    Number.isInteger(draft.simulation?.start_year) &&
      Number.isInteger(maxAge) &&
      (maxAge ?? 0) >= 18 &&
      (maxAge ?? 0) <= 200 &&
      (size === 1 ? ['A'] : ['A', 'B']).every(
        (id) =>
          (maxAge ?? 0) >=
          startYear -
            (draft.people?.[id as 'A' | 'B']?.birth_year ?? startYear),
      ),
    true,
  ][step];
  const person = (id: 'A' | 'B', label: string) => (
    <fieldset className="wizard-person">
      <legend>{label}</legend>
      <div className="person-row">
        <label className="birth-year-row">
          {t('tutorial.birthYear')}
          <NumberInput
            aria-label={t('tutorial.personBirth', { id })}
            inputMode="numeric"
            value={draft.people?.[id]?.birth_year}
            onChange={(v) => {
              let year = v;
              if (typeof year === 'number' && Number.isFinite(year)) {
                year = Math.trunc(year);
                while (year > 9999) year = Math.trunc(year / 10);
              }
              onChange(assign(draft, ['people', id, 'birth_year'], year));
            }}
          />
        </label>
        <label className="check-button">
          <input
            type="checkbox"
            aria-label={t('tutorial.citizenship', { id })}
            checked={draft.people?.[id]?.us_citizen === true}
            onChange={(event) => setCitizen(id, event.target.checked)}
          />
          <span className="check-box" aria-hidden="true" />
          <span>{t('tutorial.citizen')}</span>
        </label>
      </div>
    </fieldset>
  );
  const personLabel = (id: 'A' | 'B') =>
    t(id === 'A' ? 'tutorial.personA' : 'tutorial.personB');
  // Each person's pre-tax and after-tax savings; one person keeps the plain
  // labels.
  const retirementFields = (id: 'A' | 'B') =>
    (['pre_tax', 'after_tax'] as const).map((kind) => {
      const pre = kind === 'pre_tax';
      return (
        <div className="field-group" key={kind}>
          <label className="field-row">
            {t(pre ? 'tutorial.preTax' : 'tutorial.afterTax')}
            <span className="currency-field">
              <span className="currency-symbol" aria-hidden="true">
                $
              </span>
              <NumberInput
                aria-label={
                  size === 1
                    ? t(pre ? 'tutorial.preTaxAria' : 'tutorial.afterTaxAria')
                    : t(
                        pre
                          ? 'tutorial.preTaxAriaPerson'
                          : 'tutorial.afterTaxAriaPerson',
                        { person: personLabel(id) },
                      )
                }
                autoFocus={pre && id === 'A'}
                inputMode="numeric"
                value={balanceOf(kind, id)}
                onChange={(v) => setRetirement(kind, id, v)}
              />
            </span>
          </label>
          <p className="field-note">
            {t(pre ? 'tutorial.preTaxNote' : 'tutorial.afterTaxNote')}
          </p>
        </div>
      );
    });
  return (
    <div className="modal-overlay">
      <section
        className="modal-dialog narrow"
        role="dialog"
        aria-modal="true"
        aria-label={t('tutorial.dialog')}
      >
        <div className={confirmExit ? 'modal-stack modal-blur' : 'modal-stack'}>
          <div className="section-title">
            <div>
              <h2>
                {step < 6
                  ? t('tutorial.question', {
                      step: step + 1,
                      total: STEP_KEYS.length - 1,
                      name: t(STEP_KEYS[step]),
                    })
                  : t('tutorial.reviewTitle')}
              </h2>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={() => setConfirmExit(true)}
              aria-label={t('tutorial.exit')}
            >
              ✕
            </button>
          </div>
          <div key={step} className="wizard-body">
            {step === 0 && (
              <>
                <p>{t('tutorial.q0household')}</p>
                <Toggle
                  label={t('household.group')}
                  options={[
                    { value: 'one', label: t('household.one') },
                    { value: 'two', label: t('household.two') },
                  ]}
                  value={size === 1 ? 'one' : 'two'}
                  onPick={(v) => setSize(v === 'one' ? 1 : 2)}
                />
                <p>{t('tutorial.q0domicile')}</p>
                <Toggle
                  label={t('tutorial.domicile')}
                  options={['US', 'China'].map((v) => ({
                    value: v,
                    label: enumLabel(lang, v, v),
                  }))}
                  value={draft.people?.domicile}
                  onPick={(v) =>
                    onChange(assign(draft, ['people', 'domicile'], v))
                  }
                />
                <p className="muted">{t('tutorial.domicileNote')}</p>
              </>
            )}
            {step === 1 && (
              <>
                <p>{t('tutorial.q1')}</p>
                {person(
                  'A',
                  size === 1 ? t('tutorial.you') : t('tutorial.personA'),
                )}
                {size === 2 && person('B', t('tutorial.personB'))}
                {canFileJointly(draft) && (
                  <>
                    <p>{t('tutorial.q1filing')}</p>
                    <Toggle
                      label={t('tutorial.filing')}
                      options={['mfs', 'mfj'].map((v) => ({
                        value: v,
                        label: enumLabel(lang, v, v),
                      }))}
                      value={draft.people?.filing_status ?? 'mfs'}
                      onPick={(v) =>
                        onChange(assign(draft, ['people', 'filing_status'], v))
                      }
                    />
                    <p className="muted">{t('tutorial.filingNote')}</p>
                  </>
                )}
              </>
            )}
            {step === 2 && (
              <>
                <p>{t('tutorial.q2')}</p>
                <label className="field-row">
                  {t('tutorial.annualSpending')}
                  <span className="currency-field">
                    <span className="currency-symbol" aria-hidden="true">
                      {symbol}
                    </span>
                    <NumberInput
                      aria-label={t('tutorial.annualSpendingAria', { ccy })}
                      autoFocus
                      inputMode="numeric"
                      value={annual}
                      onChange={(v) =>
                        onChange(assign(draft, ['budget', 'annual'], v))
                      }
                    />
                  </span>
                </label>
                <div className="field-group">
                  <label className="field-row">
                    {t('tutorial.medicalSpending')}
                    <span className="currency-field">
                      <span className="currency-symbol" aria-hidden="true">
                        {symbol}
                      </span>
                      <NumberInput
                        aria-label={t('tutorial.medicalSpendingAria', { ccy })}
                        inputMode="numeric"
                        value={medical}
                        onChange={(v) =>
                          onChange(
                            assign(draft, ['budget', 'included_health'], v),
                          )
                        }
                      />
                    </span>
                  </label>
                  <p className="field-note">{t('tutorial.medicalNote')}</p>
                </div>
                <label className="check-button">
                  <input
                    type="checkbox"
                    checked={shockOn}
                    onChange={(e) => {
                      let next = assign(
                        draft,
                        ['medical', 'shock_enabled'],
                        e.target.checked,
                      );
                      // Pre-fill the schema default so the revealed input is
                      // never blank; the user can still adjust it.
                      if (
                        e.target.checked &&
                        draft.medical?.shock_median === undefined
                      )
                        next = assign(next, ['medical', 'shock_median'], 50000);
                      onChange(next);
                    }}
                  />
                  <span className="check-box" aria-hidden="true" />
                  <span>{t('tutorial.shockCheck')}</span>
                </label>
                {shockOn && (
                  <div className="wizard-sub">
                    <label className="field-row">
                      {t('tutorial.shockAmount')}
                      <span className="currency-field">
                        <span className="currency-symbol" aria-hidden="true">
                          {symbol}
                        </span>
                        <NumberInput
                          aria-label={t('tutorial.shockAmountAria', { ccy })}
                          inputMode="numeric"
                          value={shockMedian}
                          onChange={(v) =>
                            onChange(
                              assign(draft, ['medical', 'shock_median'], v),
                            )
                          }
                        />
                      </span>
                    </label>
                  </div>
                )}
                <label className="check-button">
                  <input
                    type="checkbox"
                    checked={careOn}
                    onChange={(e) => {
                      let next = assign(
                        draft,
                        ['medical', 'late_life_care', 'enabled'],
                        e.target.checked,
                      );
                      // Pre-fill sensible starting points; the user can adjust.
                      if (e.target.checked) {
                        const care = draft.medical?.late_life_care;
                        if (care?.start_age === undefined)
                          next = assign(
                            next,
                            ['medical', 'late_life_care', 'start_age'],
                            85,
                          );
                        if (care?.monthly === undefined)
                          next = assign(
                            next,
                            ['medical', 'late_life_care', 'monthly'],
                            ccy === 'USD' ? 5000 : 8000,
                          );
                      }
                      onChange(next);
                    }}
                  />
                  <span className="check-box" aria-hidden="true" />
                  <span>{t('tutorial.careCheck')}</span>
                </label>
                {careOn && (
                  <div className="wizard-sub">
                    <label className="field-row">
                      {t('tutorial.careStartAge')}
                      <NumberInput
                        aria-label={t('tutorial.careStartAge')}
                        inputMode="numeric"
                        value={careAge}
                        onChange={(v) =>
                          onChange(
                            assign(
                              draft,
                              ['medical', 'late_life_care', 'start_age'],
                              v,
                            ),
                          )
                        }
                      />
                    </label>
                    <label className="field-row">
                      {t('tutorial.careMonthly')}
                      <span className="currency-field">
                        <span className="currency-symbol" aria-hidden="true">
                          {symbol}
                        </span>
                        <NumberInput
                          aria-label={t('tutorial.careMonthlyAria', { ccy })}
                          inputMode="numeric"
                          value={careMonthly}
                          onChange={(v) =>
                            onChange(
                              assign(
                                draft,
                                ['medical', 'late_life_care', 'monthly'],
                                v,
                              ),
                            )
                          }
                        />
                      </span>
                    </label>
                  </div>
                )}
              </>
            )}
            {step === 3 && (
              <>
                <p>{t('tutorial.q3')}</p>
                <label className="field-row">
                  {t('tutorial.investmentSavings')}
                  <span className="currency-field">
                    <span className="currency-symbol" aria-hidden="true">
                      $
                    </span>
                    <NumberInput
                      aria-label={t('tutorial.investmentSavingsAria')}
                      autoFocus
                      inputMode="numeric"
                      value={balance}
                      onChange={setBalance}
                    />
                  </span>
                </label>
                {split && (
                  <div className="field-group">
                    <label className="field-row">
                      {t('tutorial.shareA')}
                      <NumberInput
                        aria-label={t('tutorial.shareA')}
                        inputMode="decimal"
                        step="any"
                        value={shareA ?? 0.5}
                        onChange={(v) =>
                          onChange(
                            upsertAccount(draft, {
                              name: 'brokerage',
                              type: 'brokerage',
                              share_A: v,
                            }),
                          )
                        }
                      />
                    </label>
                    <p className="field-note">{t('tutorial.shareNote')}</p>
                  </div>
                )}
                <p className="muted">{t('tutorial.savingsNote')}</p>
              </>
            )}
            {step === 4 && (
              <>
                <p>{t('tutorial.q4')}</p>
                {size === 1
                  ? retirementFields('A')
                  : owners.map((id) => (
                      <fieldset className="wizard-person" key={id}>
                        <legend>{personLabel(id)}</legend>
                        {retirementFields(id)}
                      </fieldset>
                    ))}
                <p className="muted">{t('tutorial.retirementNote')}</p>
              </>
            )}
            {step === 5 && (
              <>
                <p>{t('tutorial.q5')}</p>
                <label className="field-row">
                  {t('tutorial.startYear')}
                  <NumberInput
                    aria-label={t('tutorial.startYear')}
                    autoFocus
                    inputMode="numeric"
                    value={draft.simulation?.start_year}
                    onChange={(v) => {
                      let year = v;
                      if (typeof year === 'number' && Number.isFinite(year)) {
                        year = Math.trunc(year);
                        while (year > 9999) year = Math.trunc(year / 10);
                      }
                      onChange(
                        assign(draft, ['simulation', 'start_year'], year),
                      );
                    }}
                  />
                </label>
                <label className="field-row">
                  {t('tutorial.throughAge')}
                  <NumberInput
                    aria-label={t('tutorial.throughAge')}
                    inputMode="numeric"
                    value={maxAge}
                    onChange={(v) =>
                      onChange(assign(draft, ['simulation', 'max_age'], v))
                    }
                  />
                </label>
                <p className="muted">{t('tutorial.horizonNote')}</p>
              </>
            )}
            {step === 6 && (
              <ul className="wizard-review">
                <li>
                  {t('tutorial.reviewHousehold', {
                    household: t(
                      size === 1 ? 'household.one' : 'household.two',
                    ),
                    domicile: enumLabel(
                      lang,
                      draft.people?.domicile ?? '',
                      draft.people?.domicile ?? '',
                    ),
                  })}
                </li>
                <li>
                  {t('tutorial.reviewSpending', {
                    amount: (annual ?? 0).toLocaleString(intlLocale),
                    ccy,
                    medical:
                      (medical ?? 0) > 0
                        ? t('tutorial.reviewMedical', {
                            amount: medical!.toLocaleString(intlLocale),
                            ccy,
                          })
                        : '',
                  })}
                </li>
                {shockOn && (
                  <li>
                    {t('tutorial.reviewShock', {
                      amount: (shockMedian ?? 0).toLocaleString(intlLocale),
                      ccy,
                    })}
                  </li>
                )}
                {careOn && (
                  <li>
                    {t('tutorial.reviewCare', {
                      age: careAge ?? 0,
                      amount: (careMonthly ?? 0).toLocaleString(intlLocale),
                      ccy,
                    })}
                  </li>
                )}
                <li>
                  {t('tutorial.reviewSavings', {
                    balance: (balance ?? 0).toLocaleString(intlLocale),
                    pre: total('pre_tax').toLocaleString(intlLocale),
                    after: total('after_tax').toLocaleString(intlLocale),
                  })}
                </li>
                <li>
                  {t('tutorial.reviewHorizon', {
                    start: startYear,
                    age: maxAge ?? 0,
                  })}
                </li>
              </ul>
            )}
          </div>
          <div className="toolbar">
            <button
              className="secondary"
              disabled={step === 0}
              onClick={() => onStep(step - 1)}
            >
              {t('tutorial.back')}
            </button>
            {step < STEP_KEYS.length - 1 ? (
              <button
                className="primary"
                disabled={!valid}
                onClick={() => onStep(step + 1)}
              >
                {t('tutorial.next')} <span>→</span>
              </button>
            ) : (
              <button className="primary" onClick={onFinish}>
                {t('tutorial.finish')}
              </button>
            )}
          </div>
        </div>
        {confirmExit && (
          <div className="exit-confirm" role="alertdialog">
            <p>{t('tutorial.confirmExit')}</p>
            <div className="toolbar">
              <button
                className="primary"
                autoFocus
                onClick={() => setConfirmExit(false)}
              >
                {t('tutorial.keepEditing')}
              </button>
              <button className="secondary danger" onClick={onExit}>
                {t('tutorial.discardExit')}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
