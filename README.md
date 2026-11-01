# Retire — Local Retirement Simulator

React, TypeScript, Vite and ECharts. The engine, workers and result analysis all run in the browser. Upload TOML or build/edit a scenario configuration in the app, then download it to save. There is no API or backend service.

## Start the app

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/`. Choose **Load sample config**, then **Run simulation**. The sample runs 5000 paths, starts in 2027 with A/B born 1986, and has a maximum 70-year horizon. It stops earlier if net assets reach zero or below. A is a US citizen; B is not, so B uses the US nonresident (NRA) branch; the household domicile is China.

## Refresh market data

The server refreshes all five public sources on a schedule (monthly by default); the browser never fetches them:
- NYU annual returns/dividends
- FRED US CPI
- China CPI
- USD/CNY
- 10-year Treasury yield

A refresh replaces the active historical/calibration references, the two income yields and spot FX. It preserves budgets, allocations and configured China/FX risk parameters. Source dates/definitions/hashes are shown, and the Market data panel shows the data date. Failed refreshes keep serving the previous package.

The sourced example yields are **1.335854% stock income** (2025 dividends 78.57 ÷ opening index 5881.63) and **5.10% bond income** (FRED DGS10, 2026-10-15). DGS10 is a par-Treasury income proxy, which can differ from actual portfolio coupons. Neither yield adds extra total return.

The Docker image (`docker build -t retire .`, then run with a `/data` volume) serves the app plus a read-only `GET api/market-data` endpoint backed by the scheduled job. Configure it with `PORT`, `DATA_DIR`, `MARKET_DATA_REFRESH_HOURS` (default 720) and `BASE_PATH`. `npm run serve` runs the same server locally; `npm run market:refresh` runs one refresh manually. Repeat the identical collector outside the app with:

```sh
npm run data:fetch -- --output data/refreshed
```

Static hosts use the bundled data without a gateway. For reproducibility, download **run config** and the run manifest from a completed result; the manifest embeds the exact market-data package the run used. The app cannot load a market-data package back in, so rerunning a saved config reproduces the run only while the same package is active. A refresh never changes a completed or pinned run's ledger.

## Configuration and calculations

- **Fixed accounts, in withdraw order.** Every plan holds Non-retirement liquid assets, After-tax retirement savings, then Pre-tax retirement savings. With two people, each person has their own after-tax and pre-tax account (five accounts in all); with one person there are three. You edit only balances, the stocks/bonds/cash mix and pre-tax access flags; names, types and owners are fixed and hidden. Accounts of one type are drawn together, in proportion to their accessible balances, and each retirement account opens, takes RMDs and pays early-withdrawal penalties on its own owner's age. Non-retirement liquid assets start with a tax cost basis equal to their balance. Surplus cash and property-sale proceeds always land in Non-retirement liquid assets. Income treatment is fixed by asset: stocks pay qualified dividends, bonds pay coupon interest with zero-gain sales, and cash earns money-market interest. Older files with retired account keys or cash account types are rejected on import; downloads never contain them. Older two-person files with one shared after-tax and one shared pre-tax account still load: each shared account is split evenly between A and B, which reproduces their results.
- **Ownership.** Retirement accounts always belong to one person. When A and B have different US tax statuses (a citizen and an NRA), a share sets how much of the Non-retirement liquid assets is in Person A's name, 50% by default; their dividends, interest and gains are taxed by owner. Otherwise the liquid assets split evenly, or belong to the one person. Each property belongs to Person A, Person B or both evenly. For a citizen + NRA household, a Results card reruns the same market paths at Person A's share of 0–100% under both filing options and shows how the success rate changes; the main results always use your setting.
- **Every configuration input has plain-English help.** Hover a field or its info button, focus it with the keyboard, or tap the info button to read the explanation. Escape closes it. Help includes list cells, seed controls and the TOML editor. Mouse-wheel gestures cannot change a focused numeric input; decimal typing and keyboard editing still work.
- Simulation contains start year, path count, seed and Max age. Households have one or two people with one domicile country. Everyone remains alive. Financial paths stop at the younger person's Max age year (or that person's, in a one-person household) or earlier when net worth becomes nonpositive; the older can exceed it. Gompertz/death/survivor/estate transitions are removed.
- Each person has a birth year, a US citizen checkbox and an optional pension or annuity: an annual USD amount from a start age, either rising with US inflation (the default) or fixed in nominal dollars. Pensions arrive as spendable cash, are taxed as ordinary US income (a flat NRA rate for a non-citizen filing separately) and are never taxed by China.
- **Every non-US citizen is taxed as a US nonresident alien (NRA), regardless of green card, for now.** US income-tax status follows citizenship: citizens use the resident branch, and non-citizens, including green-card holders (US tax residents under real-world rules), use the NRA branch. The resident-alien branch is not implemented, so an explicit `us_income_tax_status = "resident"` for a non-citizen blocks Run. The retired `sex` field is still accepted on import but has no effect.
- **Two people with a US citizen choose separate (MFS, the default) or joint (MFJ) US returns.** A joint return is one married-filing-jointly return on both people's income and taxes a non-citizen spouse as a US resident (the IRC §6013(g) election, which in real life lasts until revoked and cannot be made again). Two non-citizens cannot file jointly. The 2026 MFJ figures came from training knowledge and still need checking against primary sources.
- **China tax applies only to non-citizens in a China-domiciled household.** A US citizen living in China is assumed always to keep the six-year exemption. A non-citizen pays 20% China tax less a same-year credit for US tax; on a joint return that credit is the joint income tax times their share of the return's gross income that China also taxes.
- All configurations use the same calculation/validation rules. Removed Simulation kind/assumptions/unresolved_inputs/legal_rules_verified/verification_note fields cannot change Run; files carrying that legacy metadata are rejected on import.
- The Random button chooses an integer from 0 through 4,294,967,295 for the simulation seed; completed/active runs retain their original inputs.
- Annual budget (includes medical) minus Medical expenses supplies ordinary spending. Medical expenses is the **single aggregate medical base for the household**. There is no recurring-spending list or People medical-base field. One-time costs (year, amount, CNY or USD) are always additional to the budget.
- Optional **flexible spending** scales the non-medical budget from the prior year's portfolio return: after an up year by a random raise of up to the raise limit, after a down year by a random cut of up to the cut limit (both default to 15%). Medical costs, shocks, care and one-time costs never flex; the ledger shows each year's multiplier.
- Medical adds per-person shocks and continuing late-life care, configured in the Medical group of the Budget section. Configure enabled, start age, monthly amount (household currency) and real growth. Care is **always additional**, begins at the chosen age for the earliest-born person and continues through the final year. It has no end age or budget scope; Medical/total/funding include it, and it stays outside included consumption. Every budget uses initial treatment; there is no budget mode.
- Social Security is **excluded from the entire simulation**: no benefits are ever paid and there are no Social Security inputs, so results never include Social Security income.
- Markets, inflation & FX has **Markets / Inflation / FX** groups. Numeric inputs preserve decimal text such as 0.003. Stock/bond yields are income portions of total returns used for taxable-account income/basis accounting. **History era** picks the sampling window (full 1928–2025 by default, or presets such as post-war, high inflation or dot-com & 2008). **Outlook shift** adds one constant, between −10% and +10%, to every sampled stock and bond return; cash, inflation and volatility are untouched. Custom means/volatilities and FX stress events are removed; old files carrying those fields are rejected on import.
- **Path stopping:** net worth includes USD accounts and property equity after mortgages, using that boundary's FX. Stop before any cash flows if it starts nonpositive, or at the first nonpositive year end. Taxes are computed and paid each simulated year; any leftover unpaid tax is deducted once at the stop. Ledger/CSV contain only simulated years; later wealth percentiles include stopped paths as zero. Positive property equity can keep a path running after liquid funds are exhausted.
- **Cash account types are retired.** Former Cash CNY/Cash USD accounts and the surplus-account selector are removed, as are the CNY cash ledger columns. CNY spending is funded by converting USD at opening FX less the configured spread.
- **What would it take:** Results solve for the extra non-retirement assets, or the annual budget with medical unchanged, that reaches 50/90/99/100% success. Solvers rerun the same market paths, can be canceled and report when a target is out of reach.

Valid files are normalized into current inputs without mutating the upload. Unknown fields, invalid types/nonfinite values, missing required facts and unsupported tax combinations remain errors; the one exception is the retired `properties[].proceeds_account`, which is dropped on import. Actual input/combination checks control Run; broad source status is reported separately.

## Year ledger

The default table shows year and ages, starting net worth (USD), spending excluding medical, full Medical, annual financial investment return, US income tax and ending net worth in today's USD. China-domicile households also see FX, and China income tax when a non-citizen owes it; two-person tax columns are household totals; a spending-multiplier column appears when flexible spending is on. A row opens the year detail; the CSV keeps every field. Opening balances precede all current-year flows. Medical includes the single Budget base, each member's shocks and continuing care; other spending includes one-time costs.

Financial return is balance-weighted across USD financial assets after opening-year flows, valued at opening FX, before personal tax/FX changes; property is excluded. No invested capital produces a missing return.

**Ledger money displays as integers.** FX/indices retain decimals and returns use percentages. Engine decisions, scalar KPIs, provenance and all 38 CSV columns retain full Float64 precision.

## Automated verification

```sh
npx playwright install chromium
npm run check
```

The gate builds the app (format check, type check, production build), runs the unit/integration tests (including the still-applicable frozen oracle cases), checks the bundled market data against the raw sources, checks the static build, and runs every browser workflow. Downloads, screenshots and evidence from browser tests go to the git-ignored `test-results/`, so test runs leave tracked files alone; only the build refreshes `src/build-info.ts` when the source changes. No manual sign-off is required.

Some individual checks:

```sh
npm test
npm run data:verify
npm run build
npm run test:e2e
```

The original M00–M11 milestone records, evidence archive and independent cross-checks were retired on 2026-10-30 and remain in git history at tag `verification-archive`.

Node 24.22.0 is pinned in the lockfile and `.node-version`; npm scripts use the installed local Node binary. Run manifests include build/configuration/reference hashes and the fixed-lifetime and stopping policies.

## Current evidence scope

- Bundled US market rows are **observed NYU/FRED history for 1928–2025**, version `nyu-fred-1928-2025-v1`. Stocks, 10-year Treasuries, T-bills and home prices come from the NYU workbook; US CPI uses FRED December-to-December changes. All 490 annual series values are independently checked. China CPI (1987–2025) and year-end USD/CNY (1981–2025) supply observed calibration references; future China/FX paths use configured parameters. [Sources, conventions and reproduction](data/README.md).
- All configurations use unchanged historical return rows, **not a 3% planning target**. Historical stocks compounded at about 10.02% before tax; an annually rebalanced 40% stock / 60% 10-year Treasury reference compounded at about 7.24%. The sample also uses 1.7% mean China inflation; it does not implement the earlier 3%-return/4%-inflation stress case. Calendar dot-com/2008/2022 engine replays are checked separately from the bootstrap forecasts.
- Tax modeling stays simple on purpose: all-long-term netting with loss carryforward, property gains at LTCG rates, no state tax, no Social Security, and same-year payment with a same-year China credit. The §1250 25% bucket is intentionally not modeled and its former scoped evidence is archived. Broad legal acceptance remains OPEN. Section 1231 loss history and lookback ordering are removed.
- The actual household draft (`createHouseholdDraft`, used by tests; the app does not offer it) preserves 5.3M gross financial assets, 2M property / 731k loans, FX 6.69 and 250k CNY with 38k included medical. Missing property inputs still prevent a household forecast. B holds a green card but, like every non-citizen, is modeled as an NRA for now; real resident-alien treatment is not implemented. Sample B is an NRA for the same reason.
- The original 55 independent M00 arithmetic answers remain frozen in `verification/fixtures/oracles.json`. The 16 still-applicable numeric cases run against product modules inside `npm test`; the other 39 are retired as superseded, and MARKET-TIMING excludes the old deposit-rate and FX-stress subfields.
- Chromium uses a single-process workaround on this macOS host. Ordinary child-process/WebKit launch fails before app load; Safari acceptance remains OPEN. On a suitable host use `RETIRE_MULTI_PROCESS=1 npm run test:e2e`; add `RETIRE_TEST_WEBKIT=1` after installing WebKit.

The explicit 20,000-path/T52 benchmark retains 23,980,000 bytes; ordinary sample T70 is separate. The 512 MiB preflight budgets modeled allocations plus reserve, not OS browser memory. The browser performance test records six runs, measured RSS and oversized-run rejection without changing N in `test-results/e2e/`.

## Static build

Serve `dist/` on a static host. Relative asset URLs support directory mounts; `RETIRE_BASE_PATH=/retire/ npm run build` sets an explicit base. Loaded assets include workers, so fresh runs/replay/upload/download work offline; a cold offline page load is unsupported.

Configurations are never read from the host or automatically saved to browser storage. The public-data gateway is also available in dev/preview, where it fetches the five sources live on each page load, and in `scripts/serve-test-build.ts`, which serves the bundled package. A plain static deployment uses the bundled package unless it also hosts the gateway (`npm run serve` or the Docker image).
