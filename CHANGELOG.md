# Changelog

All notable user-facing changes to the retire simulator. Each Docker
release (`kamarkaka4/retire:latest` + version tag) bumps `package.json` and
adds an entry here, newest first.

## Unreleased

(nothing yet)

## 0.9.2 — 2026-12-11

Scheduled market-data refresh and Docker image only (`linux/amd64`). No
simulation, configuration, or tax behavior changes; saved configs are
unaffected.

- The server refresh timer no longer overflows Node's 32-bit `setTimeout`
  limit at the 720-hour (30-day) default, which had collapsed the delay to
  1 ms and rerun the refresh dozens of times per second. Long delays now
  chain through capped timeouts, so the job runs once per interval.
- The runtime image installs `ca-certificates`, so the scheduled refresh
  can fetch the HTTPS market sources instead of failing every run with
  curl error 77.

## 0.9.1 — 2026-11-02

Assumptions tab content and help-text corrections (`linux/amd64`). No
simulation, configuration, or tax behavior changes; saved configs are
unaffected.

- The Assumptions tab now lists every assumption the simulation makes, by
  topic and in both languages, starting with the simplifications that
  matter most. Values come from the current configuration and follow
  edits immediately, including its sampled history window, each person’s
  pension, each property and whether optional features are on. Tax brackets
  and figures come from the bundled tables, and the tax rules are marked as
  not yet checked against official sources.
- Corrected three field help texts that contradicted the model: property
  owners are taxed under their own US status, recaptured depreciation has
  no separate 25% rate, and after-tax withdrawals are tax free in the US
  and China.

## 0.9.0 — 2026-11-01

A US filing choice for couples, China's six-year exemption for US citizens,
and an attribution comparison card (`linux/amd64`). Saved configs keep
loading; results change for households living in China that include a US
citizen.

- Two people with a US citizen choose separate (MFS, the default) or joint
  (MFJ) US returns on the People screen and in both guided setups. A joint
  return is one married-filing-jointly return on both people's income and
  taxes a non-citizen spouse as a US resident; two non-citizens cannot file
  jointly. The year detail shows one joint table, and the ledger splits a
  joint bill by each person's share of its gross income.
- A US citizen living in China now keeps the six-year exemption and owes
  China nothing; only non-citizens pay China tax, less a credit for US tax.
  On a joint return that credit is the joint income tax times their share
  of the return's gross income that China also taxes. The China tax column
  is hidden when nobody owes it.
- For a citizen + NRA household, a Results card compares the success rate
  at Person A's liquid share of 0–100% under both filing options, rerun on
  the same market paths; the main results keep your setting.
- 2026 MFJ tax figures are added from training knowledge and still need
  checking against primary sources. Run manifests report `retire-model-v8`.
- Known limitation: on a joint return only Person A's capital-loss
  carryforward is used; Person B's carryforward is not pooled into the
  joint return. Suspended rental losses are pooled.

## 0.8.0 — 2026-11-01

Ownership is now set by the user, plus Power-mode starting values
(`linux/amd64`). Saved configs keep loading, and results for spouses of
the same age are unchanged.

- Each person has their own after-tax and pre-tax retirement accounts: a
  two-person plan now holds five accounts (one-person plans keep three).
  Each account opens, takes RMDs and pays early-withdrawal penalties on its
  own owner's age, so a younger spouse's locked account is no longer drawn
  with a penalty. Both people's accounts of one type are drawn in
  proportion to their balances.
- When A and B have different US tax statuses (a citizen and an NRA),
  "Person A's share" sets how much of the Non-retirement liquid assets is in
  A's name (50% by default); their dividends, interest and gains are taxed
  by owner. Otherwise the liquid assets split evenly, as before.
- Each property belongs to Person A, Person B or both evenly.
- Older two-person files load with each shared retirement account split
  evenly between A and B. Run manifests report `retire-model-v7`.
- Power-mode guided setup starts every account at 60% stocks, 30% bonds
  and 10% cash (as Easy mode does), with late-life care on at 5,000 a
  month, pensions without COLA and the last-resort property sale off.
  Saved configs that leave these out load as before.

## 0.7.1 — 2026-10-31

Docker health check only (`linux/amd64`). No simulation, configuration,
or tax behavior changes; saved configs are unaffected.

- The Docker health check probes every 2 seconds during a 30-second start
  period, so the container (and `docker compose up --wait`) turns healthy
  within seconds of starting instead of after the first 60-second probe.
  Probes still run once a minute after that. Requires Docker Engine 25.0
  or later, which introduced `--start-interval`.

## 0.7.0 — 2026-10-31

Dead result fields and the development verification harness removed, plus
consistency fixes (`linux/amd64`). No simulation or tax results change;
saved configs keep loading.

- Ledger CSV drops five columns that were always constant or duplicated:
  `alive_A`, `alive_B`, `spend_plan_cny` (same as `spend_cny`),
  `withdraw_cny` and `cny_cash_cny` (always zero). CSV now has 38 columns
  and run manifests report `retire-results-v2`.
- `proceeds_account` is retired: sale proceeds always went to
  non-retirement liquid assets. Older files that still carry it load with
  the key dropped, and new downloads omit it.
- Each run keeps about 28% less chart memory, so larger runs fit within
  the 512 MiB budget.
- Every non-US citizen, including a green-card holder, is taxed as a US
  nonresident alien (NRA) for now. Assumptions and field help now say so;
  an explicit resident status for a non-citizen still blocks Run.
- Run manifests report `retire-model-v6` and `retire-draws-v4` and drop
  the stale `cny_cash_policy` field.
- Run manifests rename the aggregate `yearly_alive_not_depleted` to
  `yearly_success_probability`, the share of paths not yet depleted in
  each year; nobody dies in the model, so "alive" meant nothing.
- The Assumptions page drops its Cash CNY card, and net-worth text and the
  ledger CSV comment no longer mention CNY cash.
- The year-detail NRA tax table shows pension/annuity income in its own
  row; its base previously left pensions out.
- The dead primitive-list/tax-bracket editor is removed; no configuration
  field used its `string[]`, `number[]` or `[number,number][]` types.
- The development verification harness, milestone records, evidence
  archive and independent cross-check scripts are retired. The frozen
  oracles still run inside `npm test`, browser evidence goes to the
  git-ignored `test-results/` folder, and `npm run check` is the slimmer
  gate (build, unit tests, `data:verify`, `verify:build`, browser tests).
  The retired material remains in git history at tag
  `verification-archive`.

## 0.6.0 — 2026-10-29

Consistent type and spacing, configuration forms matching guided setup,
and start-page polish (`linux/amd64`). No simulation, configuration, or
tax behavior changes; saved configs are unaffected.

### Consistent type and spacing

- Bundled Inter with `PingFang SC` and `Microsoft YaHei` fallbacks;
  Eyebrow, Caption, and Small unified at 11px, all form controls at
  16px, and the `--ink` accent token defined.
- Spacing consolidated onto a 4/8/12/16/20/24/32/40px scale with
  unified page gutters, folded 6px/10px values, and a 6/10/12px radius
  scale. Check fields keep a 44px minimum height.

### Configuration forms

- Builder forms now share the guided setup's styling and behavior:
  shared 44px field styling, embedded guide editors, the 650px
  breakpoint, and 24px field/group gaps, with fresh-blank defaults (US
  domicile, current-year start, max age 110, random seed, one person).
- Section navigation titles enlarged to 14px; duplicated simulation
  title removed; run bar stays visible while scrolling.
- Budget shocks and late-life care can no longer fold away and show
  greyed out when unchecked; account balances fill half a row on
  desktop; people are added with a `+` button, as in Power mode.

### Start page

- Hero eyebrow removed and hero copy reworded to lead with spending,
  health costs, taxes, inflation, and the market.
- The 50-year planning example link is removed from the example card.
- The three main buttons now share one baseline, their icons are
  larger (56px), and card contents are centered.

## 0.5.2 — 2026-10-29

Favicon and brand mark only (`linux/amd64`). No configuration,
simulation, or tax behavior changes; saved configs are unaffected.

- The Reflex favicon now uses the green theme color (`#1f6259`) instead
  of brand purple, and the same mark replaces the hand-drawn R in the
  header brand tile.

## 0.5.1 — 2026-10-29

Favicon only (`linux/amd64`). No configuration, simulation, or tax
behavior changes; saved configs are unaffected.

- The browser tab now shows the Reflex brand mark (Simple Icons, brand
  purple) as a hashed SVG favicon served from the app itself.

## 0.5.0 — 2026-10-28

Guided setup redesign with Easy/Power modes, plus market and simulation
defaults (`linux/amd64`). Saved configs keep loading, except property
configs using the retired sell-when-liquid-below strategy, which strict
parsing now rejects.

### Guided setup

- A mode choice opens guided setup: Easy mode asks six questions, Power
  mode walks nine steps covering every configuration, with the builder
  editors embedded, sensible defaults pre-filled, and a one-way choice.
  The start page stays put until setup finishes, exiting asks for
  confirmation, and Start simulation runs the simulation right away.
- The example card now follows the build card; guided setup starts
  from blank.

### Power-mode fine-tuning

- One-row fields at a shared 44px height, two columns on tablet/desktop
  and one column on mobile, with inputs filling their cells and help
  shown only on info-button hover, focus, or tap.
- Household step: add/remove a second person, birth year and US citizen
  on one row, pension always expanded, domicile defaulting to United
  States. Budget, medical, accounts, and simulation steps received
  matching wording, currency, and gating passes.
- Property and one-time-cost names are edited by clicking their list
  headers (Property N / One-time cost N); the separate name and currency
  fields are gone, and currency is a narrow symbol dropdown on the
  amount input.

### Markets and simulation defaults

- Blank drafts sample full history (1928–2025) and the era selector says
  so; the income-yield default for US stocks rounds to 0.01336; market
  advanced groups start open; the FX mode reads PPP.
- Each fresh Power setup draws a new random simulation seed instead of
  the fixed 42.
- Unchecking US citizen now means non-US citizen and no longer blocks
  setup with a missing value.

## 0.4.0 — 2026-10-26

New income, spending, and planning features (`linux/amd64`). Saved
configs keep loading; new options default to off.

### Pension and annuity income

- Each person can now receive a yearly pension or annuity from a start
  age, optionally rising with US inflation. Payments arrive as spendable
  cash, are taxed as ordinary US income, and are never taxed by China.
- The year-detail modal splits retirement-account distributions from
  pension/annuity income in the AGI breakdown.

### Flexible spending

- Optional guardrails on the non-medical budget: after an up year
  spending can rise to a configurable raise limit, after a down year it
  can fall to a cut limit, with a random multiplier each year that never
  over-spends bad years or under-spends good years.
- The yearly spending multiplier is shown in the year ledger; medical
  spending, shocks, care, and one-time costs never flex.

### What-would-it-take solvers

- New Results section answers two questions at 50/90/99/100% success:
  how much extra to add to non-retirement assets, and what annual
  spending budget to set with medical expenses unchanged.
- Answers rerun the same market paths, show progress with cancel, and
  degrade honestly when a target is out of reach.

## 0.3.1 — 2026-10-23

Small refinement (`linux/amd64`).

### Year ledger

- Two-person simulations now show total US income tax and total China
  income tax columns summing both members, instead of person A's bill
  only. One-person ledgers are unchanged; the detail modal and CSV
  export keep per-person breakdowns.

## 0.3.0 — 2026-10-23

Configuration simplification pass (`linux/amd64`). Saved configs keep
loading; hidden values are derived automatically.

### Simpler configuration

- US income-tax status is now derived from citizenship and property
  ownership from household size — both inputs removed from the UI, along
  with the retired sex field and the Schema tab.
- Advanced market, inflation, FX, and medical-shock options now render
  collapsed; rarely touched knobs (China inflation internals,
  liquidation-sale triggers, proceeds account) moved to advanced.
- Removed the page footer.

### Other

- Header version badge reads the release version automatically, so it
  always matches the Docker tag.

## 0.2.0 — 2026-10-22

Market customization plus a higher-fidelity default run (`linux/amd64`).

### Markets

- New History era presets: pick a sampling window — full history
  1928–2025, postwar 1946–2025, modern 1980–2025, high-inflation
  1966–1982, or crisis periods (Great Depression 1929–1939, dot-com/GFC
  2000–2009) — instead of always sampling the full history.
- New Outlook shift knob: a single annual-return adjustment applied to
  stocks and bonds for optimistic/pessimistic scenarios; cash and
  inflation are untouched.
- Removed the low-value Sample defaults and Stable prices buttons under
  Markets, inflation & FX.

### Simulation

- Default simulation paths raised from 200 to 5000 for tighter result
  distributions; the shipped sample config uses 5000 as well.

## 0.1.0 — 2026-10-22

First Docker release (`linux/amd64`). Local Monte Carlo retirement
simulator, English + Chinese UI with real-time switching.

### Simulation model

- Fixed three accounts in strict withdraw order: non-retirement liquid
  assets (brokerage), after-tax retirement savings, pre-tax retirement
  savings. Ownership is derived: 50/50 with two people, full A with one.
- Annual surplus always lands in the brokerage account.
- US income tax per person (resident vs nonresident rules, standard
  deduction, preferential gains rates, NIIT, early-withdrawal penalty)
  plus China income tax for China-domicile households with a US tax credit.
- Required minimum distributions, Rule of 55 exemption, property holdings
  with last-resort sale in tab order, medical shocks and late-life care,
  one-time costs, CNY/USD exchange rate with conversion quota.
- Social Security is excluded from the model entirely.

### Year ledger

- Curated domicile-aware columns: USD-only net worth, Medical USD for US
  domicile, second-person and China columns hidden when inapplicable.
- Worst / P10 / Median representative-path switcher with sliding selection.
- Row click opens a detail modal: per-asset Base × Return = Gain with
  taxable-now vs tax-deferred split and a dividends row, per-resident AGI
  breakdown, per-person US and China tax base/rate tables, and an
  ending-net-worth derivation walk tied to the ledger cells.
- Full-precision CSV and path-provenance JSON downloads for any path.

### App

- Landing page with example configs, file upload, and a question-based
  guided setup (including simplified shock/care questions) that runs the
  simulation on completion.
- Results with wealth percentiles and success metrics, Assumptions,
  Compare with pinned baselines, and a Year ledger tab.
- Server-managed market data: monthly refresh on the host, pinned per run;
  users never fetch or upload market data.

### Verification

- 131 unit tests, 35/35 browser E2E, and passing M00 numeric oracle cases.
