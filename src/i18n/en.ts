/** Canonical UI strings. Every other language translates these keys. */

const enUI = {
  'meta.title': 'Retire · Local retirement planner',

  'header.home': 'Retire home',
  'header.localBadge': 'Runs on your device',
  'language.label': 'Language',

  'hero.title': 'A clearer view of retirement.',
  'hero.copy':
    'Explore how spending, health costs, taxes, inflation and the market shape your plan over a lifetime.',

  'start.backToConfig': '← Back to configuration',
  'entry.grid': 'Start a configuration',
  'entry.example.title': 'Start with an example',
  'entry.example.body':
    'A complete scenario with accounts, property, tax and market assumptions ready to explore.',
  'entry.example.load': 'Load sample config',
  'entry.guided.title': 'Guided setup',
  'entry.guided.body':
    'Answer a few questions and we build your starting configuration.',
  'entry.guided.start': 'Start guided setup',
  'entry.guided.blank': 'Build from a blank configuration',
  'entry.byo.title': 'Bring your own plan',
  'entry.byo.body':
    'Upload a TOML configuration from your device. Edit it here and download it to keep your work.',
  'actions.uploadConfig': 'Upload configuration',
  'upload.aria': 'Upload configuration file',

  'workspace.configChip': 'Configuration',
  'workspace.hint': 'Download to save · reload requires re-upload',
  'workspace.backToStart': '← Back to start',
  'workspace.newBlank': 'New blank',
  'workspace.downloadConfig': 'Download current config',

  'plan.financial': 'Financial assets · gross',
  'plan.property': 'Property equity',
  'plan.budget': 'Starting annual budget',
  'plan.health': 'Included health budget',

  'run.issues': '{count} items to resolve',
  'run.marketAttention': 'Market assumptions need attention',
  'run.ready': 'Ready to explore',
  'run.issuesHint': 'Fill the missing inputs and resolve the listed gates.',
  'run.readyHint':
    'All configurations use the same calculation rules. Your configuration stays in browser memory.',
  'run.cancel': 'Cancel run',
  'run.start': 'Run simulation',
  'run.summarizing': 'Calculating percentiles…',
  'run.completed':
    'Completed {paths} paths in {seconds}s. Configuration {hash}.',
  'run.canceled': 'Run canceled. Partial results discarded.',
  'run.failed': 'Run failed. Partial results discarded.',
  'run.local': 'All calculations run locally.',
  'run.errorPath': 'path {id}',
  'run.errorYear': 'year {year}',

  'validation.title': 'Validation and open gates',

  'tabs.label': 'Workspace tabs',
  'tabs.configuration': 'Configuration',
  'tabs.results': 'Results',
  'tabs.ledger': 'Year ledger',
  'tabs.assumptions': 'Assumptions',
  'tabs.compare': 'Compare',

  'snapshot.note':
    'Showing completed run {hash} with seed {seed}. Current draft edits, market refreshes and incomplete runs do not change it.',

  'toml.title': 'Portable TOML configuration',
  'toml.hint':
    'Every builder field follows the same parser and validator as an upload.',
  'toml.copy': 'Copy preview into editor',
  'toml.label': 'Configuration text',
  'toml.description':
    'Edit or paste a complete TOML configuration here, then choose Apply TOML to replace the editable draft. Invalid text leaves your existing configuration intact. Editing this text alone does not change the draft, completed results or any file on your device.',
  'toml.editorPath': 'TOML editor',
  'toml.placeholder': 'Paste a TOML configuration to edit and apply locally',
  'toml.apply': 'Apply TOML',
  'draft.invalidArray':
    '# Draft has an invalid array element; repair the field before exporting.',

  'export.pin': 'Pin completed run',
  'export.runConfig': 'Download run config',
  'export.manifest': 'Download run manifest',

  'error.simulation': 'Simulation or file error',
  'error.import': 'Import could not be applied',
  'error.preserved': 'Your existing configuration is preserved.',
  'error.readFile': 'Could not read local file: {detail}',
  'error.tooLarge': 'Configuration exceeds 2 MiB',

  'builder.sections': 'Configuration sections',
  'section.simulation': 'Simulation',
  'section.people': 'People',
  'section.budget': 'Budget',
  'section.accounts': 'Accounts',
  'section.properties': 'Properties',
  'section.market': 'Markets, inflation & FX',
  'section.schema_version': 'Schema',
  'household.group': 'Household size',
  'household.one': 'One person',
  'household.two': 'Two people',
  'list.count': '{count} items · order is preserved',
  'list.moveUp': 'Move {path} up',
  'list.moveDown': 'Move {path} down',
  'list.removeItem': 'Remove {path}',
  'list.addItem': 'Add {path}',
  'list.remove': 'Remove',
  'properties.labelPlaceholder': 'e.g. home address (optional)',
  'properties.itemLabel': 'Property',
  'properties.owner': 'Owner',
  'properties.ownerA': 'Person A',
  'properties.ownerB': 'Person B',
  'properties.ownerBoth': 'Both, 50/50',
  'one_time.itemLabel': 'One-time cost',
  'one_time.namePlaceholder': 'e.g. relocation, car purchase',
  'list.add': '+ Add {label}',
  'list.item': '{label} {index}',
  'builder.advancedProperty': 'Advanced property details',
  'budget.core': 'Budget',
  'budget.medical': 'Medical',
  'budget.oneTime': 'One-time costs',
  'market.markets': 'Markets',
  'market.inflation': 'Inflation',
  'market.fx': 'FX',
  'market.advanced': 'Advanced {label}',
  'market.era': 'History era',
  'market.eraHint':
    'Shortcuts for the sampling window (under Advanced). Custom means the current years match no preset.',
  'market.eraFull': 'Full history (1928–2025)',
  'market.eraPostwar': 'Post-war (1946–2025)',
  'market.eraModern': 'Modern era (1980–2025)',
  'market.eraHighInflation': 'High inflation (1966–1982)',
  'market.eraDepression': 'Great Depression (1929–1939)',
  'market.eraCrashes': 'Dot-com & 2008 (2000–2009)',
  'market.eraRecent': 'Recent years (2000–2025)',
  'market.eraCustom': 'Custom range',
  'accounts.brokerage': 'Non-retirement liquid assets',
  'accounts.preTax': 'Pre-tax retirement savings',
  'accounts.afterTax': 'After-tax retirement savings',
  'accounts.order': 'Withdrawn {index} of 3',
  'accounts.jointOwnership': 'Owned evenly by both people',
  'accounts.shareA': 'Person A’s share',
  'accounts.repairNotice':
    'This configuration does not use the fixed three accounts. Reset to continue.',
  'accounts.repair': 'Reset to the three fixed accounts',
  'accounts.stocks': 'Stocks',
  'accounts.bonds': 'Bonds',
  'accounts.cash': 'Cash',
  'accounts.allocation': 'Allocation',
  'field.required': 'Required',
  'field.default': 'Default: {value}',
  'field.select': 'Select…',
  'field.annualBudget': 'Annual (includes medical)',
  'field.flexEnabled': 'Flex spending enabled',
  'field.careEnabled': 'Late life care enabled',
  'field.medicalExpenses': 'Medical expenses',
  'field.ruleOf55': 'Rule of 55 Exemption',
  'field.allowEarly': 'Allow early withdraw',
  'field.colaLabel': 'COLA (Cost-of-Living Adjustment)',
  'seed.label': 'Generate random simulation seed',
  'seed.title': 'Generate an integer from 0 to 4,294,967,295',
  'seed.random': 'Random',
  'configField.about': 'About {path}',

  'tutorial.dialog': 'Guided setup',
  'mode.dialog': 'Choose a setup mode',
  'mode.eyebrow': 'GUIDED SETUP',
  'mode.title': 'How hands-on do you want to be?',
  'mode.close': 'Close',
  'mode.basicTitle': 'Easy mode',
  'mode.basicBody': 'A few quick questions — we’ll sweat the details.',
  'mode.advancedTitle': 'Power mode',
  'mode.advancedBody': 'Every assumption, step by step. Touch all the knobs.',
  'adv.dialog': 'Power setup',
  'adv.exit': 'Exit power setup',
  'adv.addPerson': 'Add a second person',
  'adv.removePerson': 'Remove second person',
  'adv.stepTitle': 'Step {step} of {total}: {name}',
  'adv.step.people': 'Household & people',
  'adv.step.budget': 'Spending budget',
  'adv.step.medical': 'Medical costs',
  'adv.step.accounts': 'Accounts',
  'adv.step.properties': 'Properties',
  'adv.step.oneTime': 'One-time costs',
  'adv.step.market': 'Markets',
  'adv.step.simulation': 'Simulation',
  'adv.step.review': 'Review',
  'adv.prompt.people':
    'Who is this plan for? Add a second person if needed, then fill in birth years, citizenship, and any pension income.',
  'adv.prompt.budget':
    'How much does the household spend in a normal year ({ccy})? Medical is part of the total; the flex options let spending breathe with portfolio years.',
  'adv.prompt.medical':
    'How do health costs grow, and what about shocks and late-life care? Leave the defaults if you are unsure.',
  'adv.prompt.accounts':
    'What do you hold today? Balances plus the stock/bond/cash mix for each of the three fixed accounts.',
  'adv.prompt.properties':
    'Any US rental or sale property? Skip this step if you hold none.',
  'adv.prompt.oneTime':
    'Any big one-off expenses coming up, like a wedding, a car, or a renovation?',
  'adv.prompt.market':
    'Which history should the simulation sample, and how optimistic are you? The era and outlook knobs cover most views.',
  'adv.prompt.simulation':
    'When does the plan start, how long should it run, and how many paths justify the wait?',
  'adv.reviewBody':
    'Here is your plan at a glance. Fix anything flagged below, then start the simulation.',
  'adv.reviewPeople':
    '{size} person household · {domicile} domicile · A age {ageA}',
  'adv.reviewMoney': '{budget} yearly budget · {assets} invested',
  'adv.reviewHorizon': 'Starts {start} · {paths} paths',
  'tutorial.question': 'Question {step} / {total}: {name}',
  'tutorial.reviewTitle': 'Review your starting plan',
  'tutorial.step.household': 'Household',
  'tutorial.step.people': 'People',
  'tutorial.step.spending': 'Spending',
  'tutorial.step.savings': 'Savings',
  'tutorial.step.retirement': 'Retirement',
  'tutorial.step.horizon': 'Horizon',
  'tutorial.step.done': 'Done',
  'tutorial.q0household': 'Who is this plan for?',
  'tutorial.q0domicile': 'Where does the household retire?',
  'tutorial.domicile': 'Household domicile',
  'tutorial.domicileNote':
    'One domicile covers the whole household and sets the tax treatment for everyone.',
  'tutorial.q1': 'One birth year and citizenship answer per person.',
  'tutorial.you': 'You',
  'tutorial.personA': 'Person A',
  'tutorial.personB': 'Person B',
  'tutorial.birthYear': 'Birth year',
  'tutorial.personBirth': 'Person {id} birth year',
  'tutorial.citizenship': 'Person {id} citizenship',
  'tutorial.citizen': 'US citizen',
  'tutorial.q1filing': 'How does the household file US income tax?',
  'tutorial.filing': 'US filing status',
  'tutorial.filingNote':
    'A joint return taxes a non-citizen spouse as a US resident. Separate returns tax a non-citizen as a nonresident alien (NRA).',
  'tutorial.q2': 'How much will the household spend in a typical year?',
  'tutorial.annualSpending': 'Annual spending',
  'tutorial.annualSpendingAria': 'Annual spending {ccy}',
  'tutorial.medicalSpending': 'Medical spending',
  'tutorial.medicalSpendingAria': 'Medical spending {ccy}',
  'tutorial.medicalNote':
    'Already included in annual spending above — not added on top.',
  'tutorial.shockCheck': 'Include unexpected medical shocks',
  'tutorial.shockAmount': 'Typical shock amount',
  'tutorial.shockAmountAria': 'Typical shock amount {ccy}',
  'tutorial.careCheck': 'Include late-life care',
  'tutorial.careStartAge': 'Care start age',
  'tutorial.careMonthly': 'Monthly care cost',
  'tutorial.careMonthlyAria': 'Monthly care cost {ccy}',
  'tutorial.q3': 'How much is saved outside retirement accounts?',
  'tutorial.investmentSavings': 'Liquid Assets',
  'tutorial.investmentSavingsAria': 'Liquid Assets USD',
  'tutorial.savingsNote':
    'We put it in Non-retirement liquid assets (60% stocks, 30% bonds, 10% cash), which is withdrawn first. Change the mix later in the builder.',
  'tutorial.q4': 'How much is in retirement accounts?',
  'tutorial.preTax': 'Pre-tax',
  'tutorial.preTaxNote': '(401k, traditional IRA)',
  'tutorial.preTaxAria': 'Pre-tax retirement USD',
  'tutorial.afterTax': 'After-tax',
  'tutorial.afterTaxNote': '(Roth)',
  'tutorial.afterTaxAria': 'After-tax retirement USD',
  'tutorial.preTaxAriaPerson': 'Pre-tax retirement USD, {person}',
  'tutorial.afterTaxAriaPerson': 'After-tax retirement USD, {person}',
  'tutorial.shareA': 'Person A’s share',
  'tutorial.shareNote':
    'A and B have different US tax statuses, so whose name the liquid assets are in changes their taxes. 0.7 means 70% for Person A and 30% for Person B.',
  'tutorial.retirementNote':
    'Each retirement account belongs to one person. Withdrawals spend non-retirement assets first, then after-tax, then pre-tax; both people’s accounts of one kind are drawn in proportion to their balances.',
  'tutorial.q5':
    'When does the plan start, and through what age should it run?',
  'tutorial.startYear': 'Plan start year',
  'tutorial.throughAge': 'Plan through age',
  'tutorial.horizonNote':
    'Everyone stays alive through the younger person\u2019s through-age year. Markets replay observed history with standard defaults.',
  'tutorial.reviewHousehold': '{household} retiring in {domicile}.',
  'tutorial.reviewSpending': 'Spending {amount} {ccy} per year{medical}.',
  'tutorial.reviewMedical': ', including {amount} {ccy} medical',
  'tutorial.reviewShock': 'Unexpected medical shocks around {amount} {ccy}.',
  'tutorial.reviewCare':
    'Late-life care from age {age} at {amount} {ccy} per month.',
  'tutorial.reviewSavings':
    'Liquid Assets {balance} USD; retirement {pre} USD pre-tax and {after} USD after-tax.',
  'tutorial.reviewHorizon':
    'Plan runs {start} through age {age} with historical markets.',
  'tutorial.confirmExit':
    'Exit guided setup? Your answers so far will be discarded.',
  'tutorial.keepEditing': 'Keep editing',
  'tutorial.discardExit': 'Discard and exit',
  'tutorial.back': 'Back',
  'tutorial.next': 'Next',
  'tutorial.finish': 'Start simulation',
  'tutorial.exit': 'Exit guided setup',

  'results.eyebrow': 'COMPLETED RUN',
  'results.title': 'Your simulation at a glance',
  'results.fundingTitle': 'Funding success through Max age',
  'results.fundingHint': 'No funding failure or early asset exhaustion',
  'results.terminalTitle': 'Median terminal net worth',
  'results.terminalHint': 'In today’s USD',
  'results.heirsTitle': 'Median ending assets after tax',
  'results.heirsHint': 'After leftover unpaid income tax',
  'results.wealthTitle': 'Household wealth over time',
  'results.wealthHint': 'Median and 10th–90th percentiles across all paths',
  'results.unitsAria': 'Wealth chart units',
  'results.unitRealCny': 'Today’s CNY',
  'results.unitRealUsd': 'Today’s USD',
  'results.unitNominalCny': 'Nominal CNY',
  'results.wealthChart': 'Household wealth percentile chart',
  'results.wealthNote':
    'Year-end values. A path stops at the younger person’s Max age or when net assets reach zero or below. Stopped paths contribute zero to later wealth percentiles; both people remain alive. Account balances include retirement assets before withdrawal tax.',
  'results.fundingChart': 'Funding through the horizon',
  'results.fundingDenom':
    'The curve uses all {paths} paths as their denominator.',
  'results.fundingChartLabel': 'Funding through the horizon probability chart',
  'results.fxTitle': 'Exchange rate',
  'results.fxHint': 'CNY per USD · unconditional market percentiles',
  'results.fxChart': 'Exchange rate percentile chart',
  'results.depletionTitle': 'First funding failure or asset exhaustion',
  'results.depletionSome':
    'Count of failed paths by A’s age at the first funding failure or early net-asset exhaustion.',
  'results.depletionNone':
    'No path had a funding failure or early net-asset exhaustion.',
  'results.depletionChart': 'First depletion age histogram',
  'results.taxTitle': 'Taxes and cash flow',
  'results.forcedSale': 'Forced property sale',
  'results.lifetimeTax': 'Median lifetime income tax paid',
  'results.terminalDue': 'Median ending income tax due',
  'results.taxNote':
    'Taxes are computed and paid each simulated year. Both people remain alive; no estate tax, inheritance or death-related basis reset is simulated. The broader tax/source audit remains open.',
  'solver.eyebrow': 'What would it take',
  'solver.title': 'Reaching a higher success rate',
  'solver.hint':
    'Each answer reruns your simulation with the same market paths while changing one thing. This can take a few minutes; you can cancel any time.',
  'solver.assetsTitle': 'Extra investable assets needed',
  'solver.assetsHint':
    'Additional USD added to non-retirement liquid assets, on top of what you have today.',
  'solver.spendTitle': 'Annual spending budget for the target',
  'solver.spendHint':
    'Total yearly budget in household currency with medical expenses unchanged. A below-medical answer means even zero discretionary spending is not enough.',
  'solver.target': 'Success target',
  'solver.result': 'Needed',
  'solver.solve': 'Calculate',
  'solver.cancel': 'Cancel',
  'solver.solving': 'Solving… {progress}',
  'solver.solvingTarget': 'Solving… {progress}',
  'solver.queued': 'Waiting',
  'solver.error': 'Solver failed; please retry.',
  'solver.unachievable': 'Not achievable by spending cuts alone',
  'attribution.title': 'Who should own the liquid assets?',
  'attribution.hint':
    'Results above use your setting: Person A holds {share} of the non-retirement liquid assets; US filing: {filing}. Compare shares reruns the same market paths at other shares under both filing options, so any difference comes from taxes alone.',
  'attribution.compare': 'Compare shares',
  'attribution.cancel': 'Cancel',
  'attribution.running': 'Run {done} of {total}…',
  'attribution.error': 'Comparison failed; please retry.',
  'attribution.shareA': 'Person A’s share',
  'attribution.axis': 'Person A’s share of liquid assets',
  'attribution.chart':
    'Success rate by Person A’s share of liquid assets, separate and joint returns',
  'attribution.you': 'You',
  'attribution.best':
    'Best tested: Person A holds {share}; {filing}: {rate} success (yours: {mine}).',
  'attribution.bestYours': 'Your setting is the best tested: {rate} success.',
  'chart.median': 'Median',
  'chart.p10': '10th',
  'chart.p90': '90th',
  'chart.tooltipTitle': '{year} · A age {age}',
  'chart.funded': 'Without funding shortfall',
  'chart.ageAxis': 'A age',
  'chart.pathsAxis': 'Paths',

  'ledger.eyebrow': 'REPLAY FROM COMPLETED RUN',
  'ledger.title': 'Follow one path, year by year',
  'ledger.p10': 'P10',
  'ledger.replaying': 'Replaying path {path}…',
  'ledger.downloadCsv': 'Download ledger CSV',
  'ledger.downloadProv': 'Download path provenance',
  'ledger.explainer':
    'Starting balances precede this year’s cash flows. Liquid USD includes USD financial accounts, including retirement; starting net worth includes property equity at opening FX. Medical includes the base budget, shocks and late-life care. Investment return covers USD financial accounts, weighted after opening-year cash flows, before tax and FX changes. Money is rounded to whole numbers here; downloads retain full precision.',
  'ledger.table': 'Year ledger',
  'ledger.shockDot': 'Medical shock this year',
  'ledger.pathGroup': 'Representative path',
  'ledger.yearTitle': 'Year {year} · raw provenance',
  'ledger.yearOutside': 'outside the planning horizon',
  'ledger.fxNote':
    'Transactions use opening FX {open}; ending FX {close} values the ledger.',
  'ledger.noYear': 'No year is selected inside the planning horizon.',

  'modal.title': 'Year {year} details',
  'modal.close': 'Close',
  'modal.investment': 'Investments (USD)',
  'modal.stocks': 'Stock price gains',
  'modal.bonds': 'Bonds',
  'modal.cash': 'Cash interest',
  'modal.gain': 'Gain / loss',
  'modal.taxableNow': 'Taxable now',
  'modal.deferred': 'Tax-deferred',
  'modal.realized': 'Realized gains on sales',
  'modal.return': 'Return',
  'modal.total': 'Total',
  'modal.usTax': 'US income tax (USD)',
  'modal.cnTax': 'China income tax (CNY)',
  'modal.person': 'Person {id}',
  'modal.resident': 'US tax resident',
  'modal.nonresident': 'Nonresident alien',
  'modal.jointReturn': 'Joint return (MFJ)',
  'modal.agi': 'Adjusted gross income',
  'modal.agiTitle': 'Adjusted gross income (USD)',
  'modal.rentalOther': 'Rental, property & passive (net)',
  'modal.lossDeduction': 'Capital loss deduction',
  'modal.qd': 'Qualified dividends',
  'modal.ltGains': 'Net long-term gains',
  'modal.householdNote': 'Household total for all members.',
  'modal.deduction': 'Standard deduction',
  'modal.taxable': 'Taxable income (base)',
  'modal.incomeTax': 'Income tax',
  'modal.niit': 'Net investment income tax',
  'modal.penalty': 'Early withdrawal penalty',
  'modal.totalTax': 'Total tax',
  'modal.effRate': 'Effective rate',
  'modal.base': 'Base',
  'modal.rate': 'Rate',
  'modal.tax': 'Tax',
  'modal.rentalProp': 'Rental & property',
  'modal.dividends': 'Dividends',
  'modal.pension': 'Retirement distributions',
  'modal.pensionIncome': 'Pension / annuity',
  'modal.securities': 'Securities gains',
  'modal.interest': 'Interest',
  'modal.rent': 'Rent',
  'modal.property': 'Property gains',
  'modal.beforeCredit': 'Before US credit',
  'modal.credit': 'US tax credit',
  'modal.due': 'Tax due',
  'modal.walk': 'Ending net worth walk',
  'modal.start': 'Starting investments (USD)',
  'modal.propChange': 'Property equity change (USD)',
  'modal.outflows': 'Spending, taxes, transfers (net)',
  'modal.endUsd': 'Ending investments + equity (USD)',
  'modal.viaFx': '× Closing FX {fx}',
  'modal.endCny': 'Ending net worth (CNY)',
  'modal.viaIndex': '÷ US price index {index}',
  'modal.endReal': 'Ending net worth (USD, today’s money)',

  'compare.title': 'Compare completed runs',
  'compare.unpin': 'Unpin baseline',
  'compare.paired': 'Paired: same indexed latent draws and reference versions.',
  'compare.unpaired':
    'Unpaired: seeds, timeline, counts or reference data differ.',
  'compare.metric': 'Metric',
  'compare.baseline': 'Baseline',
  'compare.current': 'Current',
  'compare.configuration': 'Configuration',
  'compare.fundingSuccess': 'Lifetime funding success',
  'compare.preTaxWealth': 'Pre-tax terminal wealth',
  'compare.netHeirs': 'Net to heirs',
  'compare.lifetimeTax': 'Lifetime income tax paid',
  'compare.terminalDue': 'Unpaid terminal income tax',
  'compare.medianSuffix': '{label} · median today’s USD',
  'compare.pathsSeed': 'Paths / seed',
  'compare.deltasTitle': 'Change for each matched path · today’s CNY',
  'compare.deltasHint':
    'Current minus baseline, matched by path ID. These percentiles describe individual path changes.',
  'compare.matched': 'Matched paths',
  'compare.downloadPaired': 'Download paired comparison',
  'compare.computing': 'Computing matched-path differences…',
  'compare.retained':
    'Baseline uses its original immutable configuration. Retained baseline buffers: {mib} MiB. Comparison temporarily copies two Float64 summary buffers.',
  'compare.downloadBaseline': 'Download baseline config',
  'compare.showLedger': 'Show baseline ledger',
  'compare.hideLedger': 'Hide baseline ledger',
  'compare.baselineLedger': 'Baseline ledger · seed {seed}',
  'compare.empty':
    'Pin a completed run, edit the configuration, then run again. A baseline stays tied to its original assumptions.',

  'assumptions.title': 'Know what the numbers assume',
  'assumptions.intro':
    'Every assumption behind the results is listed here with the current configuration’s values; change them in Configuration. Tax rules, including the {year} US figures, the treaty rates and China’s rules, have not yet been checked against official sources, so treat them as estimates.',
  'assumptions.keyTitle': 'The simplifications that matter most',
  'assumptions.keyNote':
    'Figures in this list come from the current configuration.',
  'assumptions.keyItems':
    'Everyone lives through the year the youngest person reaches the maximum age ({maxAge}), and Social Security is never paid, so results lean conservative.\n' +
    'Markets replay {sampleStart}–{sampleEnd} US history with no investment fees; stocks returned {stocksGeo} a year compounded over that period. The outlook shift adds {shift} a year to stock and bond returns.\n' +
    'Medical costs grow fast: the base rises {ageGrowth} a year for aging on top of medical inflation, about {medReal} a year above inflation, or {med30}× in real terms after 30 years. The chance of a medical shock ({shockState}) doubles every {doubling} years of age and reaches 100% a year by age {shockAll}.\n' +
    '{fxKey}\n' +
    'The brokerage account starts with no unrealized gains: its cost basis equals its starting balance, so tax on gains in existing holdings is understated.\n' +
    'There is no state income tax, including on US rent and property sales.\n' +
    'A non-citizen’s pension and pre-tax withdrawals are taxed by neither country: the US treaty rate is {nraPension} and China exempts them.\n' +
    'Withdrawals always come from brokerage, then after-tax (Roth), then pre-tax accounts, not in a tax-optimized order.\n' +
    'Person A’s share of the brokerage account never changes, so part of Person B’s surplus deposits becomes Person A’s.\n' +
    '{year} tax figures apply unchanged in the first simulated year and rise with US inflation after that.',
  'assumptions.keyFxPpp':
    'Purchasing-power parity ties the exchange rate to inflation, so the dollar cost of a yuan budget follows US inflation, adjusted by the real trend, rather than China inflation. With China inflation at {cpiMean}, historical US inflation of {usCpi} and a real trend of {trend}, the reference rate moves from {fair} to about {fx30} CNY per USD over 30 years.',
  'assumptions.keyFxDrift':
    'The exchange rate drifts {drift} a year on a log scale, so the typical rate moves from {spot} to about {fx30} CNY per USD over 30 years.',
  'assumptions.stateOn': 'on in this configuration',
  'assumptions.stateOff': 'off in this configuration',
  'assumptions.sep': '; ',
  'assumptions.scopeTitle': 'What the model covers',
  'assumptions.scopeItems':
    'Everyone stays alive through the younger person’s maximum age (in a one-person household, that person’s); there is no mortality, survivor or inheritance model.\n' +
    'Social Security is excluded from the entire simulation: no benefits are paid and there are no Social Security inputs.\n' +
    'There are no wages, new contributions or Roth conversions. Estate and gift tax, the alternative minimum tax, the qualified business income deduction and Medicare premiums are out of scope.\n' +
    'Every non-US citizen, including a green-card holder, is taxed as a US nonresident alien (NRA), even with US domicile; the resident-alien rules are not implemented.\n' +
    'Ages are calendar-year ages (year minus birth year). “Today’s money” means first-year prices: every price index starts at 1 in the first simulated year.',
  'assumptions.marketTitle': 'Markets and inflation',
  'assumptions.marketItems':
    '{label}. US stocks (S&P 500 with dividends), 10-year Treasury bonds, 3-month Treasury bills, US inflation and US home prices come as joint calendar-year rows; this configuration samples {sampleStart}–{sampleEnd} ({rows} rows).\n' +
    'Each path resamples these years in blocks averaging {block} years, wrapping from the last year back to the first. A row keeps all five series together; paths are not chronological forecasts.\n' +
    'All configurations use the selected historical rows directly, including their annual losses. The model does not impose a 3% planning return. The outlook shift ({shift}) is added to stock and bond returns only.\n' +
    'Arithmetic annual means at positive volatility are not compound returns; the table shows both.\n' +
    'There are no fund, expense-ratio or advisory fees.\n' +
    'China inflation is simulated around a long-run mean of {cpiMean}, carrying {phi} of last year’s gap from the mean, with a yearly standard deviation of {cpiSigma}, starting from {cpiStart}. It is independent of the US data.\n' +
    'Medical prices rise with consumer inflation plus {medExcess}.\n' +
    'The bond series represents 10-year US Treasuries, not a broad bond fund. Home returns measure price changes only; rent is modeled separately.',
  'assumptions.historyCaption':
    'Historical yearly averages, {sampleStart}–{sampleEnd}',
  'assumptions.series': 'Series',
  'assumptions.arithmetic': 'Arithmetic mean',
  'assumptions.geometric': 'Compound (geometric)',
  'assumptions.us_stocks': 'US stocks',
  'assumptions.us_bonds': '10-year Treasuries',
  'assumptions.usd_cash': 'Treasury bills',
  'assumptions.us_cpi': 'US inflation',
  'assumptions.us_home': 'US home prices',
  'assumptions.sourcesTitle': 'Historical data sources and calibration',
  'assumptions.fetched':
    'Fetched {date}. US inflation uses December-to-December FRED CPI. China annual-average inflation and year-end USD/CNY provide calibration references; configured parameters control future paths.',
  'assumptions.rawSha': '· raw SHA-256:',
  'assumptions.fxTitle': 'FX and purchasing power',
  'assumptions.fxItems':
    'FX is CNY per USD, starting at {spot}, in {fxMode} mode. Conversions use the start-of-year rate less a {spread} spread; year-end values use the year-end rate.\n' +
    'In PPP mode, a reference rate starting at {fair} moves each year with the China–US inflation gap plus a real trend of {trend}, and the market rate closes {adjust} of its gap to the reference each year.\n' +
    'Drift mode instead moves the rate by {drift} a year.\n' +
    'Both modes add random moves of about {fxSigma} a year, independent of markets.\n' +
    'Real CNY return equals (1 + USD return) × ending FX / beginning FX / (1 + China inflation).\n' +
    'Converting more than {quota} per person in a year is flagged; the limit is not enforced.',
  'assumptions.healthTitle': 'Spending, medical costs and care',
  'assumptions.healthItems':
    'The budget is in the domicile’s currency (CNY for China, USD for the US) and stays constant in real terms, rising with that country’s inflation. It does not fall with age.\n' +
    'Medical expenses are one base amount for both people, deducted once from the annual budget. They grow {ageGrowth} a year for aging on top of medical inflation.\n' +
    'Medical shocks ({shockState}) are additional. Each person’s yearly chance is {shockProb} at age 60 and doubles every {doubling} years of age, up to 100%. Every shock costs the same {shockSize} in today’s money, adjusted for medical inflation.\n' +
    'Late-life care ({careState}) is an additional household cost of {careMonthly} a month in today’s money. It starts when the older person reaches age {careAge}, continues to the end of the plan and rises with medical inflation plus {careGrowth} a year.\n' +
    'One-time costs are additional and rise with the inflation of their currency until paid.\n' +
    'Flexible spending ({flexState}) changes only the non-medical budget: after a positive portfolio return it rises by a random amount up to {raise}; after a zero or negative return it falls by up to {cut}. Medical costs, shocks, care and one-time costs never flex, and the yearly multiplier is shown in the ledger.',
  'assumptions.pensionTitle': 'Pension and annuity income',
  'assumptions.pensionItems':
    'Each person’s pension or annuity starts in the year they reach its start age and pays every year to the end of the plan.\n' +
    'With a cost-of-living adjustment it rises with US inflation from the first simulated year; without one, the entered amount is paid in fixed dollars, even if payments start years later.\n' +
    'It arrives as spendable USD, is taxed as ordinary US income ({nraPension} for a non-citizen filing separately) and is never taxed by China.\n' +
    '{pensions}',
  'assumptions.pensionConfig': 'This configuration: {list}.',
  'assumptions.pensionOf': '{person}: {amount} a year from age {age}, {cola}',
  'assumptions.pensionNone': '{person}: no pension',
  'assumptions.colaOn': 'rising with US inflation',
  'assumptions.colaOff': 'fixed in dollars',
  'assumptions.accountsTitle': 'Accounts and withdrawals',
  'assumptions.accountsItems':
    'A household has one brokerage (non-retirement) account plus an after-tax and a pre-tax retirement account for each person.\n' +
    'The brokerage cost basis equals the starting balance, so unrealized gains already in the account are not modeled. Person A’s brokerage share ({shareA}) is fixed for the whole plan; income, gains, deposits and withdrawals all follow it.\n' +
    'Each year’s needs are paid first from rent, RMD and pension cash, then from brokerage, then after-tax, then pre-tax accounts. Within a type, both people’s accounts are drawn in proportion to their balances, and each sale is spread across assets in proportion to their values. Surplus cash goes into the brokerage account at its target mix.\n' +
    'Every account is rebalanced to its target mix each year; gains from rebalancing the brokerage account are taxed.\n' +
    'In the brokerage account, stocks pay {stockYield} of their value as qualified dividends and bonds pay {bondYield} as interest each year, in every sampled year. Both are reinvested and split the total return; they do not add to it. Cash returns are all taxable interest.\n' +
    'Bonds are treated as held to maturity, so bond price changes are never taxed.',
  'assumptions.accessTitle': 'Retirement access and required withdrawals',
  'assumptions.accessItems':
    'Retirement accounts open at age 60, not 59½. A pre-tax account opens at 55 under a declared Rule of 55, or earlier if you allow early withdrawals; withdrawals before 60 then pay a {penalty} penalty unless the Rule of 55 applies.\n' +
    'The after-tax account is treated as a Roth: withdrawals are tax-free in the US and China, but contributions cannot be taken out early and there is no five-year rule.\n' +
    'Pre-tax withdrawals are ordinary income.\n' +
    'Required minimum distributions (RMDs) start at age {rmdBefore} for people born before 1960 and {rmdFrom} for those born in 1960 or later. Each RMD is the previous year-end balance divided by the Uniform Lifetime factor ({d72} at 72 down to {d120} at 120 and over), taken at the start of the year. The joint table for a spouse more than 10 years younger is not used.',
  'assumptions.rmdTable': 'Uniform Lifetime factors by age',
  'assumptions.propertyTitle': 'Property',
  'assumptions.propertyItems':
    'Properties are in the US and are held or sold in a chosen year. Rent assumes full occupancy and rises with US inflation plus the property’s real rent growth.\n' +
    'Maintenance, insurance and HOA fees rise with US inflation. Property tax rises with the home’s value, with no assessment cap. There are no repair or replacement costs beyond maintenance.\n' +
    'Home values follow the national US home-price series, with no local risk.\n' +
    'A mortgage has a level annual payment; any balance left is repaid from the sale price.\n' +
    'Depreciation is straight-line over {depYears} years on the building share of the basis (the basis less its land share), with a full first year.\n' +
    'A sale uses the start-of-year value, costs the property’s selling cost and is retried in later years if it cannot close; it fails if the cash needed at closing exceeds what is available.\n' +
    'A last-resort sale ({saleState}) sells properties in list order once accounts cannot cover a need.\n' +
    '{properties}',
  'assumptions.propertyConfig': 'This configuration: {list}.',
  'assumptions.propertyOf':
    '{name}: {strategy}, land share {land}, selling cost {cost}, rent growing {growth} a year above inflation',
  'assumptions.propertyNone': 'This configuration has no properties.',
  'assumptions.held': 'held',
  'assumptions.soldIn': 'sold in {year}',
  'assumptions.usTaxTitle': 'US federal income tax',
  'assumptions.usTaxItems':
    'Brackets, standard deductions and capital-gains thresholds use the {year} figures below and rise with each path’s US inflation from the first simulated year. The net investment income tax thresholds, the capital-loss limit and the rental-loss allowance are not indexed.\n' +
    'Only the standard deduction applies: there is no extra deduction at 65 and no 2025–2028 senior deduction.\n' +
    'All securities gains are long-term and all dividends are qualified. Gains and losses net each year; net losses offset ordinary income up to the limit below and carry forward without limit.\n' +
    'The {niitRate} net investment income tax applies to investment income above the thresholds below. It does not apply to nonresident aliens.\n' +
    'Rental losses up to {passive} a year are allowed, phased out between {phaseLo} and {phaseHi} of income, and none under MFS. Suspended losses are released when the property is sold.\n' +
    'Depreciation recaptured on a sale is taxed at capital-gains rates (there is no 25% rate). A net property loss is ordinary.\n' +
    'There is no state income tax, FIRPTA withholding, foreign tax credit or itemized deduction.\n' +
    'Taxes are paid in the year they arise and recalculated until they change by less than $1 (at most 10 passes), because paying tax can require more taxable withdrawals. Any unpaid tax left when a path stops is deducted once from its final net worth.',
  'assumptions.bracketsCaption':
    'Ordinary income brackets, {year}: taxable income where each rate starts (USD)',
  'assumptions.figuresCaption': 'Other {year} figures (USD)',
  'assumptions.rate': 'Rate',
  'assumptions.item': 'Item',
  'assumptions.single': 'Single',
  'assumptions.mfs': 'MFS',
  'assumptions.mfj': 'MFJ',
  'assumptions.std_deduction': 'Standard deduction',
  'assumptions.ltcg_0_top': '{ltcg0} capital-gains rate up to',
  'assumptions.ltcg_15_top':
    '{ltcg15} capital-gains rate up to ({ltcg20} above)',
  'assumptions.cap_loss_limit': 'Net capital loss against ordinary income',
  'assumptions.niit_threshold': 'Net investment income tax threshold',
  'assumptions.nraTitle': 'Non-citizens filing separately (NRA)',
  'assumptions.nraItems':
    'Dividends are taxed at {nraDiv} (US–China treaty) and brokerage gains at {nraGains}; interest is not taxed, however it is held.\n' +
    'Their own pension and pre-tax withdrawals are taxed at {nraPension} under the treaty; Roth withdrawals are tax-free.\n' +
    'Rent is taxed on net income every year at the MFS rates with no standard deduction; property gains use the regular and capital-gains rates.\n' +
    'The early-withdrawal penalty applies. There is no FIRPTA withholding when a property is sold.',
  'assumptions.filingTitle': 'Filing status',
  'assumptions.filingItems':
    'One person files as Single. A couple with at least one US citizen files separately (MFS) or jointly (MFJ); two non-citizens file separately.\n' +
    'A joint return taxes a non-citizen spouse as a US resident for the whole plan, on combined income, with pooled loss carryforwards and suspended rental losses. The net investment income tax applies to combined investment income above the MFJ threshold.\n' +
    'The ledger splits a joint return’s tax by each person’s share of gross income; each person keeps their own early-withdrawal penalty.\n' +
    'For a citizen and a non-citizen, the attribution card on the Results tab reruns the plan across Person A’s brokerage shares under both filing options, on the same market paths.\n' +
    '{household}',
  'assumptions.householdConfig':
    'This configuration: {people}; US filing status: {filing}.',
  'assumptions.citizen': '{person} is a US citizen',
  'assumptions.noncitizen': '{person} is not a US citizen',
  'assumptions.chinaTitle': 'China income tax',
  'assumptions.chinaItems':
    'China tax applies only with China domicile (this configuration: {domicile}), and only to non-citizens. A US citizen always keeps China’s six-year exemption and owes China nothing.\n' +
    'From the first year, a non-citizen pays a flat {cnRate} on dividends, interest, securities gains and property gains, and on {rentShare} of gross rent. Securities gains net within each year; losses do not carry forward.\n' +
    'Retirement withdrawals and pensions are not taxed by China.\n' +
    'China’s property gain is the US tax gain, after US depreciation, converted at the sale-year exchange rate.\n' +
    'China tax is reduced by the same year’s US income tax on income China also taxes, up to the China tax, excluding US tax on pensions, the net investment income tax and penalties. Unused credit does not carry forward. On a joint return, the credit is the joint income tax times the non-citizen’s China-taxed income divided by the couple’s gross income.',
  'assumptions.timingTitle': 'Order of each year',
  'assumptions.timingItems':
    'Each simulated year runs in this order: scheduled property sales; rent, RMD and pension cash; spending, paid from accounts before the year’s returns; investment returns; rebalancing; taxes; year-end values.\n' +
    'Random draws come from the seed ({seed}), so the same seed, configuration and data reproduce the same paths.',
  'assumptions.stopTitle': 'When a path ends and how results are measured',
  'assumptions.stopItems':
    'A path stops after the younger person’s maximum-age year (in a one-person household, that person’s), or after the first year that ends with zero or negative net worth. Net worth includes investments and property equity after mortgages. Zero or negative starting net worth stops before any yearly cash flow.\n' +
    'A path succeeds when every year’s spending and tax is paid and net worth stays positive; spending the last dollar in the final year still counts as success.\n' +
    'After a year with unpaid spending, a path counts as failed but keeps running while net worth is positive, for example while property is held. Unpaid spending is dropped, not borrowed.\n' +
    'Ledgers contain only simulated years, and stopped paths count as zero in later wealth percentiles. Percentiles interpolate linearly; real values are deflated by China inflation (CNY) or US inflation (USD). Depletion ages are Person A’s ages.\n' +
    'The what-would-it-take solvers rerun the plan on the same market paths to find the extra assets or the budget that reaches {targets} success.',
  'assumptions.registry': 'Source registry · {open} open',
  'assumptions.snapshot': 'Current scientific snapshot',
  'assumptions.configHash': 'Current configuration hash:',
  'marketData.label':
    'NYU/FRED historical US market data · {start}–{end} · China inflation and FX are modeled',

  'market.title': 'Market data',
  'market.intro':
    'The server refreshes public NYU/FRED data on a schedule. Configurations and financial inputs stay in your browser. Completed runs keep their original data.',
  'market.asOf': 'Market data as of {date}.',
  'market.stockYield': 'Stock income yield',
  'market.stockNote': 'NYU · {date} · dividends ÷ beginning-year index',
  'market.bondYield': 'Bond income yield',
  'market.bondNote': 'FRED DGS10 · {date} · 10-year Treasury par-yield proxy',
  'market.spotFx': 'Spot CNY per USD',
  'market.fxNote': 'FRED DEXCHUS · {date}',
  'market.yieldNote':
    'These yields split total investment return into income and price change; they add no extra return. A par-yield proxy can differ from your holdings’ actual coupon income. Current source values are editable in Configuration.',
  'market.sourcesTitle': 'Source dates and public data package',
  'market.fetched': 'Fetched {date}. Package SHA-256:',
  'market.retrieved': '· retrieved {date} · raw SHA-256',
  'market.cpi':
    'Latest US CPI: {us} ({usDate}, monthly year over year). Latest China CPI: {cn} ({cnDate}, annual average). Future China inflation and FX volatility still follow your configured assumptions.',
  'market.applied':
    'Applied {years} historical US years, both income yields and spot FX. China/FX calibration data updated; your risk parameters and budget are retained.',
  'market.refreshFailed': 'Public market refresh failed.',
  'market.fewerYears':
    'The fetched source has fewer complete years than the current data. Existing data are preserved.',
  'market.errorSuffix': 'Existing data and configuration are preserved.',
} as const;

export default enUI;
export type MessageKey = keyof typeof enUI;
