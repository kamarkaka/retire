import type { FieldText, Localization } from './core.ts';
import type { MessageKey } from './en.ts';

/** Simplified Chinese. Missing or extra keys fail the type check below. */
const zhUI1 = {
  'meta.title': 'Retire · 本地退休规划',

  'header.home': 'Retire 首页',
  'header.localBadge': '本地运行',
  'language.label': '语言',

  'hero.title': '更清晰地看见退休生活。',
  'hero.copy': '探索支出、医疗费用、税收、通胀和市场如何影响您一生的规划。',

  'start.backToConfig': '← 返回配置',
  'entry.grid': '开始配置',
  'entry.example.title': '从示例开始',
  'entry.example.body':
    '一个完整方案，账户、房产、税务与市场假设俱全，可直接探索。',
  'entry.example.load': '加载示例配置',
  'entry.guided.title': '引导式设置',
  'entry.guided.body': '回答几个问题，我们为您生成初始配置。',
  'entry.guided.start': '开始引导设置',
  'entry.guided.blank': '从空白配置开始',
  'entry.byo.title': '使用自己的方案',
  'entry.byo.body': '从设备上传 TOML 配置。在此编辑并下载保存您的工作。',
  'actions.uploadConfig': '上传配置',
  'upload.aria': '上传配置文件',

  'workspace.configChip': '配置',
  'workspace.hint': '下载以保存 · 重新加载需再次上传',
  'workspace.backToStart': '← 返回开始页',
  'workspace.newBlank': '新建空白',
  'workspace.downloadConfig': '下载当前配置',

  'plan.financial': '金融资产 · 税前总额',
  'plan.property': '房产净值',
  'plan.budget': '起始年度预算',
  'plan.health': '其中医疗预算',

  'run.issues': '还有 {count} 项待处理',
  'run.marketAttention': '市场假设需要检查',
  'run.ready': '就绪，可以开始探索',
  'run.issuesHint': '补全缺失输入并处理所列事项。',
  'run.readyHint': '所有配置使用相同的计算规则。您的配置保留在浏览器内存中。',
  'run.cancel': '取消运行',
  'run.start': '运行模拟',
  'run.summarizing': '正在计算分位数…',
  'run.completed': '已完成 {paths} 条路径（{seconds} 秒）。配置 {hash}。',
  'run.canceled': '运行已取消，部分结果已丢弃。',
  'run.failed': '运行失败，部分结果已丢弃。',
  'run.local': '所有计算均在本地完成。',
  'run.errorPath': '路径 {id}',
  'run.errorYear': '年份 {year}',

  'validation.title': '校验与待处理项',

  'tabs.label': '工作区标签页',
  'tabs.configuration': '配置',
  'tabs.results': '结果',
  'tabs.ledger': '年度账本',
  'tabs.assumptions': '假设说明',
  'tabs.compare': '对比',

  'snapshot.note':
    '当前显示的是已完成的运行 {hash}（种子 {seed}）。草稿修改、市场数据刷新和未完成的运行不会改变它。',

  'toml.title': '可携带的 TOML 配置',
  'toml.hint': '构建器中的每个字段都遵循与上传文件相同的解析与校验规则。',
  'toml.copy': '将预览复制到编辑器',
  'toml.label': '配置文本',
  'toml.description':
    '在此处编辑或粘贴完整 TOML 配置，然后选择"应用 TOML"以替换可编辑草稿。无效文本不会影响现有配置。仅编辑此处文本不会改变草稿、已完成的结果，也不会改变设备上的任何文件。',
  'toml.editorPath': 'TOML 编辑器',
  'toml.placeholder': '粘贴 TOML 配置以便在本地编辑和应用',
  'toml.apply': '应用 TOML',
  'draft.invalidArray': '# 草稿中存在无效的数组元素，请先修复该字段再导出。',

  'export.pin': '固定已完成的运行',
  'export.runConfig': '下载运行配置',
  'export.manifest': '下载运行清单',

  'error.simulation': '模拟或文件错误',
  'error.import': '导入未能应用',
  'error.preserved': '您现有的配置已保留。',
  'error.readFile': '无法读取本地文件：{detail}',
  'error.tooLarge': '配置超过 2 MiB',

  'builder.sections': '配置分区',
  'section.simulation': '模拟设置',
  'section.people': '人员',
  'section.budget': '预算',
  'section.accounts': '账户',
  'section.properties': '房产',
  'section.market': '市场、通胀与汇率',
  'section.schema_version': '格式版本',
  'household.group': '家庭人数',
  'household.one': '一人',
  'household.two': '两人',
  'list.count': '{count} 项 · 顺序保留',
  'list.moveUp': '将 {path} 上移',
  'list.moveDown': '将 {path} 下移',
  'list.removeItem': '删除 {path}',
  'list.addItem': '添加 {path}',
  'list.remove': '删除',
  'properties.labelPlaceholder': '例如：家庭住址（可选）',
  'properties.itemLabel': '房产',
  'properties.owner': '所有者',
  'properties.ownerA': '成员 A',
  'properties.ownerB': '成员 B',
  'properties.ownerBoth': '两人各 50%',
  'one_time.itemLabel': '一次性支出',
  'one_time.namePlaceholder': '例如：搬家、购车',
  'list.add': '+ 添加{label}',
  'list.item': '{label} {index}',
  'builder.advancedProperty': '房产高级明细',
  'budget.core': '预算',
  'budget.medical': '医疗',
  'budget.oneTime': '一次性支出',
  'market.markets': '市场',
  'market.inflation': '通胀',
  'market.fx': '汇率',
  'market.advanced': '高级{label}',
  'market.era': '历史时期',
  'market.eraHint':
    '抽样窗口（位于高级中）的快捷方式。“自定义”表示当前年份与任一预设都不匹配。',
  'market.eraFull': '完整历史（1928–2025）',
  'market.eraPostwar': '战后（1946–2025）',
  'market.eraModern': '现代（1980–2025）',
  'market.eraHighInflation': '高通胀（1966–1982）',
  'market.eraDepression': '大萧条（1929–1939）',
  'market.eraCrashes': '互联网泡沫与2008（2000–2009）',
  'market.eraRecent': '近年（2000–2025）',
  'market.eraCustom': '自定义区间',
  'accounts.brokerage': '非退休流动资产',
  'accounts.preTax': '税前退休储蓄',
  'accounts.afterTax': '税后退休储蓄',
  'accounts.order': '第 {index}/3 顺位支取',
  'accounts.jointOwnership': '两人平均拥有',
  'accounts.shareA': '成员 A 的份额',
  'accounts.repairNotice': '该配置未使用三个固定账户。请重置后继续。',
  'accounts.repair': '重置为三个固定账户',
  'accounts.stocks': '股票',
  'accounts.bonds': '债券',
  'accounts.cash': '现金',
  'accounts.allocation': '资产配置',
  'field.required': '必填',
  'field.default': '默认值：{value}',
  'field.select': '请选择…',
  'field.annualBudget': '年度（含医疗）',
  'field.flexEnabled': '启用浮动支出',
  'field.careEnabled': '启用晚年护理',
  'field.medicalExpenses': '医疗费用',
  'field.ruleOf55': '55 岁规则豁免',
  'field.allowEarly': '允许提前支取',
  'field.colaLabel': 'COLA（生活成本调整）',
  'seed.label': '生成随机模拟种子',
  'seed.title': '生成一个 0 到 4,294,967,295 之间的整数',
  'seed.random': '随机',
  'configField.about': '关于 {path}',

  'tutorial.dialog': '引导式设置',
  'mode.dialog': '选择设置模式',
  'mode.eyebrow': '引导式设置',
  'mode.title': '您想多深入地参与？',
  'mode.close': '关闭',
  'mode.basicTitle': '简单模式',
  'mode.basicBody': '回答几个简单问题，细节交给我们。',
  'mode.advancedTitle': '专业模式',
  'mode.advancedBody': '逐步设置每一项假设，掌控每个细节。',
  'adv.dialog': '专业设置',
  'adv.exit': '退出专业设置',
  'adv.addPerson': '添加第二位成员',
  'adv.removePerson': '移除第二位成员',
  'adv.stepTitle': '第 {step} / {total} 步：{name}',
  'adv.step.people': '家庭与成员',
  'adv.step.budget': '支出预算',
  'adv.step.medical': '医疗费用',
  'adv.step.accounts': '账户',
  'adv.step.properties': '房产',
  'adv.step.oneTime': '一次性支出',
  'adv.step.market': '市场',
  'adv.step.simulation': '模拟设置',
  'adv.step.review': '检查',
  'adv.prompt.people':
    '这份计划为谁而做？如有需要可添加第二位成员，然后填写出生年份、国籍及养老金收入。',
  'adv.prompt.budget':
    '家庭正常年份花多少钱（{ccy}）？医疗包含在总额中；浮动选项让支出随组合表现呼吸。',
  'adv.prompt.medical':
    '医疗费用如何增长？冲击与晚年护理如何安排？不确定就保留默认值。',
  'adv.prompt.accounts':
    '今天持有多少资产？三个固定账户各自的余额与股/债/现金比例。',
  'adv.prompt.properties': '有美国出租或待售房产吗？没有可跳过这一步。',
  'adv.prompt.oneTime': '近期有大额一次性支出吗，例如婚礼、购车或装修？',
  'adv.prompt.market':
    '模拟应抽样哪段历史？您有多乐观？历史时期与前景偏移基本够用。',
  'adv.prompt.simulation': '计划何时开始、运行多久？多少路径值得等待？',
  'adv.reviewBody': '这是您的计划概览。修正下方标出的问题，然后开始模拟。',
  'adv.reviewPeople': '{size} 人家庭 · 定居{domicile} · A 年龄 {ageA}',
  'adv.reviewMoney': '年预算 {budget} · 已投 {assets}',
  'adv.reviewHorizon': '{start} 年开始 · {paths} 路径',
  'tutorial.question': '问题 {step} / {total}：{name}',
  'tutorial.reviewTitle': '检查您的初始方案',
  'tutorial.step.household': '家庭',
  'tutorial.step.people': '人员',
  'tutorial.step.spending': '支出',
  'tutorial.step.savings': '储蓄',
  'tutorial.step.retirement': '退休账户',
  'tutorial.step.horizon': '期限',
  'tutorial.step.done': '完成',
  'tutorial.q0household': '这个方案为谁制定？',
  'tutorial.q0domicile': '家庭在哪里退休？',
  'tutorial.domicile': '家庭定居地',
  'tutorial.domicileNote': '一个定居地覆盖全家，并决定所有人的税务处理。',
  'tutorial.q1': '每人回答一个出生年份和一个公民身份问题。',
  'tutorial.you': '您',
  'tutorial.personA': '成员 A',
  'tutorial.personB': '成员 B',
  'tutorial.birthYear': '出生年份',
  'tutorial.personBirth': '成员{id}出生年份',
  'tutorial.citizenship': '成员{id}公民身份',
  'tutorial.citizen': '美国公民',
  'tutorial.q1filing': '家庭如何申报美国个人所得税？',
  'tutorial.filing': '美国报税身份',
  'tutorial.filingNote':
    '联合申报时，非公民配偶按美国税务居民纳税；分别申报时，非公民按非居民外国人（NRA）纳税。',
  'tutorial.q2': '家庭典型一年的支出是多少？',
  'tutorial.annualSpending': '年度支出',
  'tutorial.annualSpendingAria': '年度支出 {ccy}',
  'tutorial.medicalSpending': '医疗支出',
  'tutorial.medicalSpendingAria': '医疗支出 {ccy}',
  'tutorial.medicalNote': '已包含在上述年度支出中，不会额外叠加。',
  'tutorial.shockCheck': '包含突发医疗支出',
  'tutorial.shockAmount': '单次突发金额',
  'tutorial.shockAmountAria': '单次突发金额 {ccy}',
  'tutorial.careCheck': '包含晚年护理',
  'tutorial.careStartAge': '护理起始年龄',
  'tutorial.careMonthly': '每月护理费用',
  'tutorial.careMonthlyAria': '每月护理费用 {ccy}',
  'tutorial.q3': '退休账户之外有多少储蓄？',
  'tutorial.investmentSavings': '流动资产',
  'tutorial.investmentSavingsAria': '流动资产 美元',
  'tutorial.savingsNote':
    '我们将其放入非退休流动资产（60% 股票、30% 债券、10% 现金），最先支取。之后可在构建器中调整配比。',
  'tutorial.q4': '退休账户中有多少钱？',
  'tutorial.preTax': '税前',
  'tutorial.preTaxNote': '（401k、传统 IRA）',
  'tutorial.preTaxAria': '税前退休账户 美元',
  'tutorial.afterTax': '税后',
  'tutorial.afterTaxNote': '（Roth）',
  'tutorial.afterTaxAria': '税后退休账户 美元',
  'tutorial.preTaxAriaPerson': '税前退休账户 美元，{person}',
  'tutorial.afterTaxAriaPerson': '税后退休账户 美元，{person}',
  'tutorial.shareA': '成员 A 的份额',
  'tutorial.shareNote':
    'A 与 B 的美国税务身份不同，流动资产登记在谁名下会影响税负。0.7 表示成员 A 占 70%，成员 B 占 30%。',
  'tutorial.retirementNote':
    '每个退休账户只属于一个人。支取顺序为：先非退休资产，再税后，最后税前；两人的同类账户按余额比例支取。',
  'tutorial.q5': '方案从哪一年开始，规划到多少岁？',
  'tutorial.startYear': '方案起始年份',
  'tutorial.throughAge': '规划至年龄',
  'tutorial.horizonNote':
    '所有人均存活至年轻者的终点年龄年份。市场按历史数据和标准默认假设回放。',
  'tutorial.reviewHousehold': '{household}，退休定居{domicile}。',
  'tutorial.reviewSpending': '每年支出 {amount} {ccy}{medical}。',
  'tutorial.reviewMedical': '，其中医疗 {amount} {ccy}',
  'tutorial.reviewShock': '突发医疗支出约 {amount} {ccy}。',
  'tutorial.reviewCare': '晚年护理自 {age} 岁起，每月 {amount} {ccy}。',
  'tutorial.reviewSavings':
    '流动资产 {balance} 美元；退休账户税前 {pre} 美元、税后 {after} 美元。',
  'tutorial.reviewHorizon': '方案从 {start} 年运行至 {age} 岁，采用历史市场。',
  'tutorial.confirmExit': '退出引导式设置？目前为止的回答将被丢弃。',
  'tutorial.keepEditing': '继续编辑',
  'tutorial.discardExit': '丢弃并退出',
  'tutorial.back': '上一步',
  'tutorial.next': '下一步',
  'tutorial.finish': '开始模拟',
  'tutorial.exit': '退出引导式设置',
};

const zhUI2 = {
  'results.eyebrow': '已完成的运行',
  'results.title': '模拟结果一览',
  'results.fundingTitle': '全程资金充足率',
  'results.fundingHint': '无资金短缺、无资产提前耗尽',
  'results.terminalTitle': '终点净资产中位数',
  'results.terminalHint': '以今日美元计',
  'results.heirsTitle': '税后剩余资产中位数',
  'results.heirsHint': '扣除未缴清所得税后',
  'results.wealthTitle': '家庭财富变化',
  'results.wealthHint': '所有路径的中位数与 10%–90% 分位数',
  'results.unitsAria': '财富图单位',
  'results.unitRealCny': '今日人民币',
  'results.unitRealUsd': '今日美元',
  'results.unitNominalCny': '名义人民币',
  'results.wealthChart': '家庭财富分位数图',
  'results.wealthNote':
    '年末数值。路径在年轻人达到最高年龄的年份停止，或在净资产降至零或以下时停止。已停止路径在后续财富分位数中计为零；两人都依然存活。账户余额包含缴税前的退休资产。',
  'results.fundingChart': '全程资金状况',
  'results.fundingDenom': '该曲线以全部 {paths} 条路径为分母。',
  'results.fundingChartLabel': '全程资金概率图',
  'results.fxTitle': '汇率',
  'results.fxHint': '人民币/美元 · 无条件市场分位数',
  'results.fxChart': '汇率分位数图',
  'results.depletionTitle': '首次资金失败或资产耗尽',
  'results.depletionSome':
    '按首次资金失败或净资产提前耗尽时 A 的年龄统计的失败路径数。',
  'results.depletionNone': '没有路径出现资金失败或净资产提前耗尽。',
  'results.depletionChart': '首次耗尽年龄直方图',
  'results.taxTitle': '税收与现金流',
  'results.forcedSale': '强制房产出售',
  'results.lifetimeTax': '终身已缴所得税中位数',
  'results.terminalDue': '终点应缴所得税中位数',
  'results.taxNote':
    '每年计算并缴纳税款。两人都依然存活；不模拟遗产税、继承或死亡导致的成本重置。更广泛的税务与来源审计仍未完结。',
  'solver.eyebrow': '需要什么条件',
  'solver.title': '达到更高的成功率',
  'solver.hint':
    '每个答案都用相同的市场路径重新运行模拟，只改变一项。这可能需要几分钟；可随时取消。',
  'solver.assetsTitle': '需要追加的可投资资产',
  'solver.assetsHint': '在现有资产基础上，向非退休流动资产追加的美元金额。',
  'solver.spendTitle': '达到目标所需的年度支出预算',
  'solver.spendHint':
    '按家庭货币计的年度总预算，医疗费用不变。低于医疗费的答案意味着即使零可支配支出也不够。',
  'solver.target': '成功率目标',
  'solver.result': '需要',
  'solver.solve': '计算',
  'solver.cancel': '取消',
  'solver.solving': '计算中… {progress}',
  'solver.solvingTarget': '计算中… {progress}',
  'solver.queued': '等待中',
  'solver.error': '求解失败，请重试。',
  'solver.unachievable': '仅靠削减支出无法达到',
  'attribution.title': '流动资产应归谁名下？',
  'attribution.hint':
    '上方结果使用您的设置：成员 A 持有非退休流动资产的 {share}；美国报税方式：{filing}。“比较比例”会用相同的市场路径，在两种报税方式下重算其他比例，差异只来自税务。',
  'attribution.compare': '比较比例',
  'attribution.cancel': '取消',
  'attribution.running': '第 {done}/{total} 次运行…',
  'attribution.error': '比较失败，请重试。',
  'attribution.shareA': '成员 A 的比例',
  'attribution.axis': '成员 A 持有的流动资产比例',
  'attribution.chart': '按成员 A 流动资产比例与报税方式划分的成功率',
  'attribution.you': '您',
  'attribution.best':
    '测试中最佳：成员 A 持有 {share}；{filing}：成功率 {rate}（您的：{mine}）。',
  'attribution.bestYours': '您的设置已是测试中最佳：成功率 {rate}。',
  'chart.median': '中位数',
  'chart.p10': '10%',
  'chart.p90': '90%',
  'chart.tooltipTitle': '{year} · A 年龄 {age}',
  'chart.funded': '无资金短缺',
  'chart.ageAxis': 'A 年龄',
  'chart.pathsAxis': '路径数',

  'ledger.eyebrow': '从已完成运行回放',
  'ledger.title': '逐年查看一条路径',
  'ledger.p10': 'P10',
  'ledger.replaying': '正在回放路径 {path}…',
  'ledger.downloadCsv': '下载账本 CSV',
  'ledger.downloadProv': '下载路径溯源',
  'ledger.explainer':
    '期初余额先于本年现金流。流动美元包括美元金融账户（含退休账户）；期初净资产包括按开盘汇率计的房产净值。医疗包括基础预算、冲击和晚年护理。投资回报覆盖美元金融账户，按开盘年现金流后加权，税前且不计汇率变动。此处金额四舍五入到整数；下载保留完整精度。',
  'ledger.table': '年度账本',
  'ledger.shockDot': '本年发生突发医疗',
  'ledger.pathGroup': '代表性路径',
  'ledger.yearTitle': '年份 {year} · 原始溯源',
  'ledger.yearOutside': '规划范围之外',
  'ledger.fxNote': '交易使用开盘汇率 {open}；收盘汇率 {close} 用于账本计价。',
  'ledger.noYear': '规划范围内未选择年份。',

  'modal.title': '{year} 年明细',
  'modal.close': '关闭',
  'modal.investment': '投资（美元）',
  'modal.stocks': '股票价差收益',
  'modal.bonds': '债券',
  'modal.cash': '现金利息',
  'modal.gain': '收益 / 亏损',
  'modal.taxableNow': '当年应税',
  'modal.deferred': '递延纳税',
  'modal.realized': '已实现销售收益',
  'modal.return': '收益率',
  'modal.total': '合计',
  'modal.usTax': '美国所得税（美元）',
  'modal.cnTax': '中国所得税（人民币）',
  'modal.person': '成员 {id}',
  'modal.resident': '美国税收居民',
  'modal.nonresident': '非居民外国人',
  'modal.jointReturn': '夫妻联合申报 (MFJ)',
  'modal.agi': '调整后总收入',
  'modal.agiTitle': '调整后总收入（美元）',
  'modal.rentalOther': '租金、房产和被动（净额）',
  'modal.lossDeduction': '资本亏损扣除',
  'modal.qd': '合格股息',
  'modal.ltGains': '长期净收益',
  'modal.householdNote': '全户合计。',
  'modal.deduction': '标准扣除额',
  'modal.taxable': '应税收入（计税基数）',
  'modal.incomeTax': '所得税',
  'modal.niit': '净投资所得税',
  'modal.penalty': '提前支取罚金',
  'modal.totalTax': '总税额',
  'modal.effRate': '实际税率',
  'modal.base': '基数',
  'modal.rate': '税率',
  'modal.tax': '税额',
  'modal.rentalProp': '租金和房产',
  'modal.dividends': '股息',
  'modal.pension': '退休账户支取',
  'modal.pensionIncome': '养老金 / 年金',
  'modal.securities': '证券收益',
  'modal.interest': '利息',
  'modal.rent': '租金',
  'modal.property': '房产收益',
  'modal.beforeCredit': '抵免前',
  'modal.credit': '美国税抵免',
  'modal.due': '应缴税额',
  'modal.walk': '期末净资产推导',
  'modal.start': '期初投资（美元）',
  'modal.propChange': '房产净值变动（美元）',
  'modal.outflows': '支出、税款、转账（净额）',
  'modal.endUsd': '期末投资+净值（美元）',
  'modal.viaFx': '× 期末汇率 {fx}',
  'modal.endCny': '期末净资产（人民币）',
  'modal.viaIndex': '÷ 美国物价指数 {index}',
  'modal.endReal': '期末净资产（美元现值）',

  'compare.title': '对比已完成的运行',
  'compare.unpin': '取消固定基线',
  'compare.paired': '配对成功：索引隐变量抽样与参考数据版本相同。',
  'compare.unpaired': '未配对：种子、时间轴、数量或参考数据不同。',
  'compare.metric': '指标',
  'compare.baseline': '基线',
  'compare.current': '当前',
  'compare.configuration': '配置',
  'compare.fundingSuccess': '终身资金充足率',
  'compare.preTaxWealth': '税前终点财富',
  'compare.netHeirs': '留给继承人净额',
  'compare.lifetimeTax': '终身已缴所得税',
  'compare.terminalDue': '终点未缴所得税',
  'compare.medianSuffix': '{label} · 今日美元中位数',
  'compare.pathsSeed': '路径数 / 种子',
  'compare.deltasTitle': '每条配对路径的变化 · 今日人民币',
  'compare.deltasHint':
    '当前减基线，按路径 ID 配对。这些分位数描述单条路径的变化。',
  'compare.matched': '配对路径数',
  'compare.downloadPaired': '下载配对对比',
  'compare.computing': '正在计算配对路径差异…',
  'compare.retained':
    '基线使用其原始不可变配置。保留的基线缓冲：{mib} MiB。对比会临时复制两个 Float64 汇总缓冲。',
  'compare.downloadBaseline': '下载基线配置',
  'compare.showLedger': '显示基线账本',
  'compare.hideLedger': '隐藏基线账本',
  'compare.baselineLedger': '基线账本 · 种子 {seed}',
  'compare.empty':
    '固定一次已完成的运行，修改配置后再次运行。基线始终绑定其原始假设。',

  'assumptions.title': '了解数字背后的假设',
  'assumptions.intro':
    '此页列出结果背后的全部假设，数值取自当前配置，可在配置中修改。税务规则（包括 {year} 年美国数据、协定税率和中国规则）尚未与官方来源核对，请视为估算。',
  'assumptions.keyTitle': '影响最大的简化',
  'assumptions.keyNote': '此列表中的数字取自当前配置。',
  'assumptions.keyItems':
    '所有人都活到最年轻者达到最高年龄（{maxAge} 岁）的那一年，且从不领取社会保障金，因此结果偏保守。\n' +
    '市场重放 {sampleStart}–{sampleEnd} 年美国历史，不计投资费用；该期间股票年复合回报为 {stocksGeo}。前景偏移每年为股票和债券回报增加 {shift}。\n' +
    '医疗费用增长很快：基础医疗在医疗通胀之上每年因年龄再增 {ageGrowth}，即每年比通胀高约 {medReal}，30 年后实际增至 {med30} 倍。医疗冲击（{shockState}）的概率年龄每增 {doubling} 岁翻倍，到 {shockAll} 岁达到每年 100%。\n' +
    '{fxKey}\n' +
    '证券账户起始时没有未实现收益：成本基础等于起始余额，因此低估了现有持仓收益的税负。\n' +
    '不计州所得税，美国租金和房产出售也不例外。\n' +
    '非公民的养老金和税前提取在两国都不征税：美国协定税率为 {nraPension}，中国予以免税。\n' +
    '提取顺序固定为证券账户、税后（Roth）账户、税前账户，而非按节税优化。\n' +
    '成员 A 在证券账户中的份额始终不变，因此成员 B 存入的结余有一部分会归 A 所有。\n' +
    '{year} 年税务数据在模拟首年原样适用，此后随美国通胀上调。',
  'assumptions.keyFxPpp':
    '购买力平价将汇率与通胀挂钩，因此人民币预算的美元成本随美国通胀（经实际趋势调整）而非中国通胀变化。中国通胀为 {cpiMean}、美国历史通胀为 {usCpi}、实际趋势为 {trend} 时，参考汇率在 30 年内从 {fair} 变为约 {fx30} 人民币/美元。',
  'assumptions.keyFxDrift':
    '汇率每年按对数漂移 {drift}，因此典型汇率在 30 年内从 {spot} 变为约 {fx30} 人民币/美元。',
  'assumptions.stateOn': '本配置中已开启',
  'assumptions.stateOff': '本配置中未开启',
  'assumptions.sep': '；',
  'assumptions.scopeTitle': '模型涵盖范围',
  'assumptions.scopeItems':
    '所有人都活到年轻者的最高年龄（一人家庭为该人的最高年龄）；没有死亡率、遗属或遗产模型。\n' +
    '整个模拟不含社会保障金：从不发放福利，也没有社会保障金输入。\n' +
    '没有工资、新增缴款或 Roth 转换。遗产与赠与税、替代性最低税、合格营业收入扣除和 Medicare 保费不在范围内。\n' +
    '所有非美国公民（包括绿卡持有人）均按美国非居民外籍人士（NRA）征税，定居美国也不例外；尚未实现居民外籍人士规则。\n' +
    '年龄按日历年计算（年份减出生年份）。“今日货币”指首年价格：所有价格指数在模拟首年均为 1。',
  'assumptions.marketTitle': '市场与通胀',
  'assumptions.marketItems':
    '{label}。美股（含股息的标普 500）、10 年期美国国债、3 个月期国库券、美国通胀和美国房价为联合日历年数据行；本配置抽样 {sampleStart}–{sampleEnd} 年（{rows} 行）。\n' +
    '每条路径按平均 {block} 年的块重采样这些年份，到最后一年后回到第一年。每行的五个序列保持在一起；路径不是按时间顺序的预测。\n' +
    '所有配置直接使用所选历史行，包括其中的年度亏损。模型不设 3% 规划回报。前景偏移（{shift}）只加到股票和债券回报上。\n' +
    '在波动为正时，算术年均值不是复合回报；下表同时列出两者。\n' +
    '不计基金费用、费率或顾问费。\n' +
    '中国通胀围绕 {cpiMean} 的长期均值模拟，上年偏离均值的部分延续 {phi}，年度标准差 {cpiSigma}，起始值 {cpiStart}。它与美国数据相互独立。\n' +
    '医疗价格随消费通胀上涨，另加 {medExcess}。\n' +
    '债券序列代表 10 年期美国国债，而非广泛债券基金。房产回报仅计价格变动；租金另行建模。',
  'assumptions.historyCaption': '历史年均值，{sampleStart}–{sampleEnd} 年',
  'assumptions.series': '序列',
  'assumptions.arithmetic': '算术均值',
  'assumptions.geometric': '复合（几何）均值',
  'assumptions.us_stocks': '美股',
  'assumptions.us_bonds': '10 年期美国国债',
  'assumptions.usd_cash': '国库券',
  'assumptions.us_cpi': '美国通胀',
  'assumptions.us_home': '美国房价',
  'assumptions.sourcesTitle': '历史数据来源与校准',
  'assumptions.fetched':
    '{date} 获取。美国通胀使用 FRED 12 月同比 CPI。中国年均通胀和年末美元/人民币提供校准参考；未来路径由配置参数控制。',
  'assumptions.rawSha': '· 原始 SHA-256：',
  'assumptions.fxTitle': '汇率与购买力',
  'assumptions.fxItems':
    '汇率为人民币/美元，起始为 {spot}，采用{fxMode}。换汇使用年初汇率减去 {spread} 的点差；年末价值使用年末汇率。\n' +
    '购买力平价模式下，参考汇率从 {fair} 起，每年随中美通胀差加 {trend} 的实际趋势变动；市场汇率每年收敛其与参考汇率差距的 {adjust}。\n' +
    '漂移模式改为每年变动 {drift}。\n' +
    '两种模式都叠加每年约 {fxSigma} 的随机波动，与市场无关。\n' +
    '实际人民币回报 =（1 + 美元回报）× 年末汇率 / 年初汇率 /（1 + 中国通胀）。\n' +
    '每人每年换汇超过 {quota} 时仅作标记，不强制执行额度。',
  'assumptions.healthTitle': '支出、医疗费用与护理',
  'assumptions.healthItems':
    '预算以定居地货币计（中国为人民币，美国为美元），按实际购买力保持不变，随该国通胀上涨，不随年龄减少。\n' +
    '医疗费用是两人共用的一个基础金额，只从年度预算中扣除一次。它在医疗通胀之上每年因年龄再增 {ageGrowth}。\n' +
    '医疗冲击（{shockState}）为额外支出。每人 60 岁时的年度概率为 {shockProb}，年龄每增 {doubling} 岁翻倍，最高 100%。每次冲击金额相同，为今日货币 {shockSize}，按医疗通胀调整。\n' +
    '晚年护理（{careState}）为额外的家庭支出，每月按今日货币计为 {careMonthly}。自年长者达到 {careAge} 岁起，持续到规划结束，随医疗通胀另加每年 {careGrowth} 上涨。\n' +
    '一次性支出为额外支出，在支付前随其货币的通胀上涨。\n' +
    '支出浮动（{flexState}）只调整非医疗预算：组合回报为正之后随机上浮，最多 {raise}；回报为零或负之后随机下调，最多 {cut}。医疗费用、冲击、护理和一次性支出永不浮动，年度乘数显示在账本中。',
  'assumptions.pensionTitle': '养老金与年金收入',
  'assumptions.pensionItems':
    '每人的养老金或年金从达到起始年龄的年份开始，每年发放直至规划结束。\n' +
    '有生活费调整时，自模拟首年起随美国通胀上调；没有时，按输入金额支付固定美元，即使多年后才开始发放。\n' +
    '给付作为可支出美元到账，按美国普通所得征税（分别申报的非公民为 {nraPension}），中国永不征税。\n' +
    '{pensions}',
  'assumptions.pensionConfig': '本配置：{list}。',
  'assumptions.pensionOf': '{person}：自 {age} 岁起每年 {amount}，{cola}',
  'assumptions.pensionNone': '{person}：没有养老金',
  'assumptions.colaOn': '随美国通胀上调',
  'assumptions.colaOff': '固定美元金额',
  'assumptions.accountsTitle': '账户与提取',
  'assumptions.accountsItems':
    '家庭有一个证券（非退休）账户，另外每人各有一个税后和一个税前退休账户。\n' +
    '证券账户的成本基础等于起始余额，因此不模拟账户中已有的未实现收益。成员 A 的证券账户份额（{shareA}）在整个规划中固定，收益、利得、存入和提取都按此份额分配。\n' +
    '每年的需求先用租金、RMD 和养老金现金支付，然后依次从证券账户、税后账户、税前账户提取。同类账户中，两人的账户按余额比例提取，每次出售按各资产价值比例分摊。结余现金按目标配置存入证券账户。\n' +
    '每个账户每年再平衡到目标配置；证券账户再平衡产生的利得需纳税。\n' +
    '在证券账户中，股票每年按价值的 {stockYield} 支付合格股息，债券按 {bondYield} 支付利息，所有抽样年份都相同。两者都再投资，只是拆分总回报，不增加回报。现金回报全部为应税利息。\n' +
    '债券视为持有至到期，因此债券价格变动从不征税。',
  'assumptions.accessTitle': '退休账户支取与最低提取',
  'assumptions.accessItems':
    '退休账户在 60 岁开放，而非 59½ 岁。声明 55 岁规则的税前账户在 55 岁开放，允许提前支取时可更早开放；60 岁前的提取需缴纳 {penalty} 罚款，除非适用 55 岁规则。\n' +
    '税后账户按 Roth 处理：提取在美国和中国均免税，但不能提前取出本金，也没有五年规则。\n' +
    '税前提取为普通所得。\n' +
    '最低提取额（RMD）对 1960 年前出生者从 {rmdBefore} 岁开始，对 1960 年及以后出生者从 {rmdFrom} 岁开始。每年的 RMD 为上年末余额除以统一寿命表系数（72 岁为 {d72}，降至 120 岁及以上为 {d120}），在年初提取。不使用配偶年轻 10 岁以上时的联合寿命表。',
  'assumptions.rmdTable': '各年龄的统一寿命表系数',
  'assumptions.propertyTitle': '房产',
  'assumptions.propertyItems':
    '房产位于美国，可持有或在选定年份出售。租金假设满租，随美国通胀加该房产的租金实际增长率上涨。\n' +
    '维护费、保险和 HOA 费用随美国通胀上涨。房产税随房屋价值上涨，没有估值上限。除维护费外不计维修或更换成本。\n' +
    '房屋价值跟随全美房价序列，不计地区风险。\n' +
    '房贷每年等额还款；出售时用售价偿还剩余本金。\n' +
    '折旧按 {depYears} 年直线法计提，基数为税务基础中的房屋部分（扣除土地占比），首年按全年计提。\n' +
    '出售按年初价值进行，扣除该房产的出售费用，无法完成时在之后年份重试；若成交所需现金超过可用资金，出售失败。\n' +
    '兜底房产出售（{saleState}）在账户无法满足需求时按列表顺序出售房产。\n' +
    '{properties}',
  'assumptions.propertyConfig': '本配置：{list}。',
  'assumptions.propertyOf':
    '{name}：{strategy}，土地占比 {land}，出售费用 {cost}，租金每年比通胀多涨 {growth}',
  'assumptions.propertyNone': '本配置没有房产。',
  'assumptions.held': '持有',
  'assumptions.soldIn': '于 {year} 年出售',
  'assumptions.usTaxTitle': '美国联邦所得税',
  'assumptions.usTaxItems':
    '税级、标准扣除额和资本利得门槛使用下列 {year} 年数据，并自模拟首年起随各路径的美国通胀上调。净投资所得税门槛、资本亏损抵扣上限和出租亏损额度不随通胀调整。\n' +
    '只适用标准扣除额：没有 65 岁额外扣除，也没有 2025–2028 年的老年人扣除。\n' +
    '所有证券利得均为长期，所有股息均为合格股息。利得与亏损按年净额结算；净亏损可抵扣普通所得至下表上限，其余无限期结转。\n' +
    '{niitRate} 的净投资所得税适用于超过下表门槛的投资收入，不适用于非居民外籍人士。\n' +
    '出租亏损每年最多可抵扣 {passive}，收入在 {phaseLo} 至 {phaseHi} 之间逐步取消，MFS 下为零。暂停的亏损在房产出售时释放。\n' +
    '出售时收回的折旧按资本利得税率征税（没有 25% 税率）。房产净亏损为普通亏损。\n' +
    '不计州所得税、FIRPTA 预扣、外国税收抵免或分项扣除。\n' +
    '税款在发生当年缴纳，并反复计算直至变动小于 1 美元（最多 10 轮），因为缴税可能需要更多应税提取。路径停止时未缴清的税款从最终净资产中一次性扣除。',
  'assumptions.bracketsCaption':
    '{year} 年普通所得税级：各税率起始的应税收入（美元）',
  'assumptions.figuresCaption': '{year} 年其他数据（美元）',
  'assumptions.rate': '税率',
  'assumptions.item': '项目',
  'assumptions.single': '单身',
  'assumptions.mfs': '分别申报',
  'assumptions.mfj': '联合申报',
  'assumptions.std_deduction': '标准扣除额',
  'assumptions.ltcg_0_top': '{ltcg0} 资本利得税率上限',
  'assumptions.ltcg_15_top': '{ltcg15} 资本利得税率上限（以上为 {ltcg20}）',
  'assumptions.cap_loss_limit': '净资本亏损可抵普通所得',
  'assumptions.niit_threshold': '净投资所得税门槛',
  'assumptions.nraTitle': '分别申报的非公民（NRA）',
  'assumptions.nraItems':
    '股息按 {nraDiv} 征税（中美税收协定），证券账户利得按 {nraGains} 征税；利息不征税，无论如何持有。\n' +
    '本人的养老金和税前提取按协定税率 {nraPension} 征税；Roth 提取免税。\n' +
    '租金每年按净收入以 MFS 税率征税，没有标准扣除额；房产利得适用普通和资本利得税率。\n' +
    '适用提前支取罚款。出售房产时不计 FIRPTA 预扣。',
  'assumptions.filingTitle': '报税身份',
  'assumptions.filingItems':
    '一人按单身申报。至少有一名美国公民的夫妇可分别申报（MFS）或联合申报（MFJ）；两名非公民分别申报。\n' +
    '联合申报时，非公民配偶在整个规划中按美国居民纳税，合并收入，亏损结转和暂停的出租亏损合并计算。净投资所得税适用于超过 MFJ 门槛的合并投资收入。\n' +
    '账本按各自在总收入中的份额拆分联合申报的税款；提前支取罚款由各自承担。\n' +
    '对于一名公民与一名非公民的家庭，结果页的归属卡片在相同的市场路径上，按两种申报方式和一系列成员 A 证券账户份额重新运行规划。\n' +
    '{household}',
  'assumptions.householdConfig': '本配置：{people}；美国报税身份：{filing}。',
  'assumptions.citizen': '{person}是美国公民',
  'assumptions.noncitizen': '{person}不是美国公民',
  'assumptions.chinaTitle': '中国个人所得税',
  'assumptions.chinaItems':
    '只有定居中国时才计中国税（本配置的定居地：{domicile}），且只针对非公民。美国公民始终享受中国的六年免税，不缴中国税。\n' +
    '非公民从第一年起，对股息、利息、证券利得和房产利得按 {cnRate} 统一税率纳税，租金按总额的 {rentShare} 纳税。证券利得按年净额结算；亏损不结转。\n' +
    '中国不对退休提取和养老金征税。\n' +
    '中国的房产利得为扣除美国折旧后的美国应税利得，按出售年份汇率折算。\n' +
    '中国税可用同年对中国同样征税的收入所缴的美国所得税抵免，以中国税为限，不含美国对养老金的税、净投资所得税和罚款。未用完的抵免不结转。联合申报时，抵免额为联合所得税乘以非公民的中国应税收入占夫妇总收入的比例。',
  'assumptions.timingTitle': '每年的计算顺序',
  'assumptions.timingItems':
    '每个模拟年份按以下顺序进行：计划中的房产出售；租金、RMD 和养老金现金；支出，在当年回报之前从账户支付；投资回报；再平衡；纳税；年末价值。\n' +
    '随机抽样来自随机种子（{seed}），因此相同的种子、配置和数据会重现相同的路径。',
  'assumptions.stopTitle': '路径何时结束、结果如何衡量',
  'assumptions.stopItems':
    '路径在年轻者达到最高年龄的年份之后停止（一人家庭为该人的最高年龄），或在首个年末净资产为零或负的年份之后停止。净资产包括投资和扣除房贷后的房产净值。起始净资产为零或负时，在任何年度现金流之前即停止。\n' +
    '每年的支出和税款都能支付、且净资产保持为正，路径即为成功；在最后一年花完最后一元仍算成功。\n' +
    '某年出现未付支出后，路径记为失败，但只要净资产为正（例如仍持有房产）就继续运行。未付支出直接放弃，不借款。\n' +
    '账本只包含模拟年份，已停止路径在之后的财富分位数中计为零。分位数采用线性插值；实际价值按中国通胀（人民币）或美国通胀（美元）折算。耗尽年龄为成员 A 的年龄。\n' +
    '“需要多少”求解器在相同的市场路径上重新运行规划，求出达到 {targets} 成功率所需的追加资产或预算。',
  'assumptions.registry': '来源登记 · {open} 项未完',
  'assumptions.snapshot': '当前科学快照',
  'assumptions.configHash': '当前配置哈希：',
  'marketData.label':
    'NYU/FRED 美国历史市场数据 · {start}–{end} · 中国通胀与汇率为模型假设',

  'market.title': '市场数据',
  'market.intro':
    '服务器按计划刷新公开的 NYU/FRED 数据。配置与财务输入保留在浏览器中。已完成的运行保留其原始数据。',
  'market.asOf': '市场数据截至 {date}。',
  'market.stockYield': '股票收益率',
  'market.stockNote': 'NYU · {date} · 股息 ÷ 年初指数',
  'market.bondYield': '债券收益率',
  'market.bondNote': 'FRED DGS10 · {date} · 10 年期国债票面收益代理',
  'market.spotFx': '即期人民币/美元',
  'market.fxNote': 'FRED DEXCHUS · {date}',
  'market.yieldNote':
    '这些收益将总投资回报拆分为收益与价格变动，不增加额外回报。票面收益代理可能与您持仓的实际票息不同。当前来源数值可在"配置"中编辑。',
  'market.sourcesTitle': '来源日期与公开数据包',
  'market.fetched': '{date} 获取。数据包 SHA-256：',
  'market.retrieved': '· 获取于 {date} · 原始 SHA-256',
  'market.cpi':
    '美国最新 CPI：{us}（{usDate}，月度同比）。中国最新 CPI：{cn}（{cnDate}，年均）。未来中国通胀与汇率波动仍遵循您的配置假设。',
  'market.applied':
    '已应用 {years} 个美国历史年份、两类收益率与即期汇率。中国/汇率校准数据已更新；您的风险参数与预算保留。',
  'market.refreshFailed': '公开市场刷新失败。',
  'market.fewerYears': '获取来源的完整年份少于当前数据。现有数据予以保留。',
  'market.errorSuffix': '现有数据与配置予以保留。',
};

const zhLabels: Record<string, string> = {
  age_growth: '年龄增长',
  allow_early_trad: '允许提前支取',
  amount: '金额',
  annual: '年度总额',
  balance: '余额',
  birth_year: '出生年份',
  block_mean_years: '分块平均年数',
  cola: '通胀调整',
  cost_basis: '成本基础',
  currency: '货币',
  depreciation_taken: '已提折旧',
  domicile: '定居地',
  filing_status: '报税身份',
  enabled: '启用',
  fx_adjust_speed: '汇率调整速度',
  fx_drift: '汇率漂移',
  fx_fair_value: '汇率公允值',
  fx_mode: '汇率模式',
  fx_quota_usd_per_person: '人均换汇额度（美元）',
  fx_real_trend: '汇率实际趋势',
  fx_sigma: '汇率波动率',
  fx_spot: '即期汇率',
  fx_spread: '换汇点差',
  flex_cut: '支出下限',
  flex_enabled: '支出浮动',
  flex_raise: '支出上限',
  hoa_monthly: '物业费（月）',
  home_cpi_mean: '本国 CPI 均值',
  home_cpi_phi: '本国 CPI 持续性',
  home_cpi_sigma: '本国 CPI 波动率',
  home_cpi_start: '本国 CPI 初值',
  id: '编号',
  included_health: '医疗费用',
  income_yield_us_bonds: '美债收益率',
  income_yield_us_stocks: '美股收益率',
  insurance_annual: '保险（年）',
  label: '标签',
  land_share: '土地占比',
  last_resort_property_sale: '兜底房产出售',
  maintenance_annual: '维护费（年）',
  max_age: '最高年龄',
  medical_excess_inflation: '医疗超额通胀',
  monthly: '月费用',
  mortgage_balance: '房贷余额',
  mortgage_rate: '房贷利率',
  mortgage_years_left: '房贷剩余年限',
  n_paths: '路径数',
  name: '名称',
  owner: '所有者',
  outlook_shift: '前景偏移',
  pension: '养老金 / 年金',
  property_tax_annual: '房产税（年）',
  real_growth: '实际增长',
  rent_monthly: '租金（月）',
  rent_real_growth: '租金实际增长',
  rule_of_55: '55 岁规则豁免',
  sample_end: '抽样结束年',
  sample_start: '抽样起始年',
  schema_version: '格式版本',
  seed: '随机种子',
  sell_year: '出售年份',
  selling_cost: '出售费用率',
  sex: '性别',
  share_A: 'A 占比',
  shock_enabled: '启用冲击',
  shock_median: '冲击金额',
  shock_prob_at_60: '60 岁冲击概率',
  shock_prob_doubling_years: '冲击概率翻倍年数',
  start_age: '起始年龄',
  start_year: '起始年份',
  strategy: '策略',
  type: '类型',
  us_bonds: '美债',
  us_citizen: '美国公民',
  us_income_tax_status: '美国所得税身份',
  us_stocks: '美股',
  usd_cash: '美元现金',
  value: '价值',
  year: '年份',
  accounts: '账户',
  allocation: '资产配置',
  median: '中位数',
  one_time: '一次性支出',
  properties: '房产',
  worst: '最差',
  age_A: 'A 年龄',
  age_B: 'B 年龄',
  fx: '汇率',
  home_index: '本国价格指数',
  usd_index: '美元价格指数',
  spend_mult: '支出乘数',
  spend_cny: '日常支出（人民币）',
  medical_cny: '医疗（人民币）',
  medical_base_cny: '基础医疗（人民币）',
  medical_shock_cny: '医疗冲击（人民币）',
  one_time_cny: '一次性支出（人民币）',
  included_consumption_cny: '计入消费（人民币）',
  additional_consumption_cny: '额外消费（人民币）',
  rent_cash_usd: '租金现金（美元）',
  rmd_usd: '最低提款（美元）',
  portfolio_return: '美元组合回报',
  withdraw_usd: '支取（美元）',
  convert_usd: '换汇（美元）',
  tax_us_A: '美国所得税 A',
  tax_us_B: '美国所得税 B',
  tax_cn_A: '中国所得税 A',
  tax_cn_B: '中国所得税 B',
  tax_us_total: '美国所得税（合计）',
  tax_cn_total: '中国所得税（合计）',
  liquid_usd: '期末流动美元',
  property_equity_usd: '房产净值（美元）',
  net_worth_cny: '净资产（人民币）',
  net_worth_cny_real: '净资产实际值（人民币）',
  liquid_cny_real: '流动资产实际值（人民币）',
  net_worth_usd_real: '净资产实际值（美元）',
  shortfall_cny: '资金缺口（人民币）',
  forced_sale: '强制出售',
  sale_failed: '出售失败',
  fx_quota_flag: '换汇额度标记',
  starting_liquid_usd: '期初流动美元',
  starting_net_worth_cny: '期初净资产（人民币）',
  starting_net_worth_usd: '期初净资产（美元）',
  spend_excluding_medical_cny: '支出（人民币，不含医疗）',
  medical_total_cny: '医疗合计（人民币）',
  medical_total_usd: '医疗合计（美元）',
  annual_investment_return: '年度综合投资回报',
};

const zhEnums: Record<string, string> = {
  CNY: 'CNY',
  USD: 'USD',
  US: '美国',
  China: '中国',
  A: '成员 A',
  B: '成员 B',
  F: '女',
  M: '男',
  brokerage: '证券账户',
  pre_tax: '税前退休',
  after_tax: '税后退休',
  hold: '持有',
  sell_year: '按年出售',
  resident: '居民',
  nonresident: '非居民',
  unresolved: '未确定',
  drift: '漂移模式',
  ppp: '购买力平价',
  mfs: '夫妻分别申报 (MFS)',
  mfj: '夫妻联合申报 (MFJ)',
};

const zhUnits: Record<string, string> = {
  'CNY/USD': '人民币/美元',
  'USD, current nominal': '美元，当前名义',
  'USD current nominal': '美元，当前名义',
  'USD/month today': '美元/月，今日价格',
  'USD/person/year': '美元/人/年',
  'USD/year today': '美元/年，今日价格',
  'access exception': '支取例外',
  'access policy': '支取政策',
  'account reference': '账户引用',
  age: '年龄',
  'annual CPI SD': '年 CPI 标准差',
  'annual decimal rate': '年率（小数）',
  'annual log change': '年对数变动',
  'annual log-FX SD': '年对数汇率标准差',
  'calendar year': '日历年',
  classification: '分类',
  currency: '货币',
  'currency today': '货币，今日价格',
  descriptive: '描述性',
  dimensionless: '无量纲',
  fraction: '比例',
  'household CNY/USD today': '家庭人民币/美元，今日价格',
  'household CNY/USD/month today': '家庭人民币/美元/月，今日价格',
  'household CNY/USD/year today': '家庭人民币/美元/年，今日价格',
  label: '标签',
  'label/reference/provenance': '标签/引用/溯源',
  mode: '模式',
  owner: '所有者',
  paths: '路径数',
  'persistence factor': '持续性系数',
  'sale policy': '出售政策',
  'sale strategy': '出售策略',
  setting: '设置',
  uint32: '32 位无符号整数',
  version: '版本',
  wrapper: '容器',
  years: '年',
};

const REQUIRED = '必填；留空则保持缺省并阻止运行';
const OPTIONAL = '选填；缺省则使用声明的默认值';
const STRICT = '键名须为已知键；数字须有限；整数须为安全整数；见规范 §9.2。';

const zhFields: Record<string, FieldText> = {
  schema_version: {
    description:
      '配置文件格式的版本。请保持为 1，以便应用读取文件。这不是财务假设。',
    omission: REQUIRED,
    constraints: '必须为 1；缺失则需旧版迁移预览。',
  },
  'simulation.start_year': {
    description:
      '退休的第一个日历年。年龄按该年减去每人出生年份计算。起始余额与今日支出金额适用于该年年初。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'simulation.n_paths': {
    description:
      '模拟多少种可能的退休未来。路径越多，概率与分位数估计越稳定，但耗时与内存也越多。每条路径使用相同的财务规则，但市场与医疗结果不同。',
    omission: OPTIONAL,
    constraints: '1 至 100000（含）；精确值；内存预检可能拒绝。',
  },
  'simulation.seed': {
    description:
      '控制随机抽样的数字。相同的种子、配置与参考数据可复现相同路径。使用 0 到 4,294,967,295 的整数；旁边按钮可随机选择。',
    omission: OPTIONAL,
    constraints: '0 至 4294967295（含）。',
  },
  'simulation.max_age': {
    description:
      '模拟包含年轻人达到该年龄的年份。假设两人都一直存活。若某路径净资产（含扣除房贷后的房产净值）降至零或负，则提前结束。',
    omission: OPTIONAL,
    constraints:
      '不低于年轻人起始年龄（一人则为该人起始年龄）；所有人存活至该最高年龄年份；内存预检限制期限。',
  },
  'market.sample_start': {
    description:
      '可抽样的最早历史年份，用于美国投资回报、美国通胀和美国房价。各序列使用相同的年份以保留历史相关性。请选择至少包含 10 个完整年份的窗口。',
    omission: OPTIONAL,
    constraints: '须在有效历史内；窗口不小于 10 年。',
  },
  'market.sample_end': {
    description:
      '可抽样的最晚历史年份。与抽样起始年共同决定历史结果池；不决定退休终点年份，也不预测未来回报。',
    omission: OPTIONAL,
    constraints: '须在有效历史内；不小于起始年 +9。',
  },
  'market.outlook_shift': {
    description:
      '叠加在抽样美股与美债回报上的年度偏移，用于表达市场将比历史更热或更冷的观点。0 表示完全回放历史。以小数输入：0.02 表示每年加两个百分点。波动率、危机序列、通胀与现金回报不变。',
    omission: OPTIONAL,
    constraints: '-0.1...0.1；叠加于抽样股债回报。',
  },
  'market.block_mean_years': {
    description:
      '跳转到另一个历史起点之前，连续保留历史年份的平均长度。分块越长，越能保留繁荣与危机时期的序列特征。这是平均值，而非固定块长。',
    omission: OPTIONAL,
    constraints: '不小于 1。',
  },
  'market.home_cpi_mean': {
    description:
      '本国经济长期年通胀假设。本国定居家庭的支出跟随相应的本国价格指数。以小数输入：0.04 表示年 4%。定居美国时忽略，改用历史回放通胀。',
    omission: OPTIONAL,
    constraints: STRICT,
  },
  'market.home_cpi_phi': {
    description:
      '上一年本国通胀相对长期均值延续到下一年的程度。零表示无延续；正值使高或低通胀更可能持续。这是持续性系数，不是通胀率。',
    omission: OPTIONAL,
    constraints: 'v1 规范利率范围下为 -0.5 至 0.5。',
  },
  'market.home_cpi_sigma': {
    description:
      '本国通胀年度随机变动的幅度。零表示无随机变动；0.018 表示 1.8 个百分点的标准差。长期均值与持续性仍然有效。',
    omission: OPTIONAL,
    constraints: '0 至 0.5；生成的 CPI 须大于 -1。',
  },
  'market.home_cpi_start': {
    description:
      '第一个模拟年份之前一刻的本国通胀率，通过持续性设置影响第一年通胀计算。以小数输入：0.04 表示 4%。',
    omission: OPTIONAL,
    constraints: STRICT,
  },
  'market.fx_spot': {
    description:
      '起始汇率，人民币/美元。例如 6.69 表示扣除换汇成本前 1 美元兑 6.69 元。数字越小，美元计价的人民币支出越贵。刷新市场数据会更新为最新观测值。',
    omission: OPTIONAL,
    constraints: '大于 0。',
  },
  'market.fx_fair_value': {
    description:
      '购买力平价（PPP）模式使用的起始参考汇率。该参考随中美通胀差及实际趋势设置变动，是建模假设，可能与当前即期汇率不同。漂移模式不用它推动汇率。',
    omission: OPTIONAL,
    constraints: '大于 0。',
  },
  'market.fx_adjust_speed': {
    description:
      'PPP 模式下汇率向通胀调整后参考汇率靠拢的速度。零表示无此拉力；数值越大调整越快。漂移模式忽略此设置。',
    omission: OPTIONAL,
    constraints: '0 至 1。',
  },
  'market.fx_sigma': {
    description:
      '年度汇率随机变动的幅度，按对数尺度计量。零表示无汇率噪声。0.042 约为小幅变动下 4.2% 的年波动率，不是保证的年度变动。',
    omission: OPTIONAL,
    constraints: '0 至 0.5。',
  },
  'market.fx_real_trend': {
    description:
      'PPP 参考汇率在中美通胀差之外的年度趋势。正值推高人民币/美元（人民币走弱），负值则走强。这是对数变动：0.01 约为年 1%。漂移模式忽略。',
    omission: OPTIONAL,
    constraints: STRICT,
  },
  'market.fx_mode': {
    description:
      'PPP 使汇率向跟随中美通胀差的参考汇率靠拢；漂移则采用所选的年度漂移。两种模式都叠加 FX 波动率指定的汇率噪声。',
    omission: OPTIONAL,
    constraints: STRICT,
  },
  'market.fx_drift': {
    description:
      '仅漂移模式使用的年度人民币/美元变动（噪声之前）。正值使人民币走弱，负值走强。这是对数变动：0.01 约为年增长 1.005%。PPP 模式忽略此设置。',
    omission: OPTIONAL,
    constraints: '-0.2 至 0.2；为年对数变动，非简单百分比。',
  },
  'market.fx_spread': {
    description:
      '美元与人民币双向兑换成本。以小数输入：0.003 表示 0.3%。成本越高，同样人民币支出所需美元越多，人民币换回美元所得越少。',
    omission: OPTIONAL,
    constraints: '0 ≤ 点差 <1；换算分母须为正。',
  },
  'market.fx_quota_usd_per_person': {
    description:
      '每人每年美元换人民币的额度，用于标记可能的额度问题。两人家庭按两倍比较。超额时在账本中标记；不阻止换汇，也不模拟银行审批。该金额不随通胀调整。',
    omission: OPTIONAL,
    constraints: '非负名义美元；不指数化。',
  },
  'market.medical_excess_inflation': {
    description:
      '在中国通胀之上额外增加的年度医疗价格通胀。例如中国通胀 4% 加此处 0.02，则当年医疗价格增长 6%。影响基础医疗预算、医疗冲击和晚年护理；年龄相关增长是另一设置。',
    omission: OPTIONAL,
    constraints: STRICT,
  },
  'market.income_yield_us_stocks': {
    description:
      '证券股票持仓中视为再投资股息的年份额，用于税务计算。其余抽样总回报为价格变动；该收益不增加总回报。刷新使用最新完整 NYU 年份股息除以年初标普 500 点位。以小数输入：0.013 表示 1.3%。',
    omission: OPTIONAL,
    constraints:
      '0 至 1；NYU 2025 股息 / 年初标普点位 = 0.01336；拆分总回报，不增加回报。',
  },
  'market.income_yield_us_bonds': {
    description:
      '证券债券持仓中视为再投资票息的年份额，用于税务计算。该收益已是抽样总回报的一部分，不重复计入。刷新使用最新 FRED 10 年期国债票面收益作代理，可能与您持仓实际票息不同。以小数输入：0.051 表示 5.1%。',
    omission: OPTIONAL,
    constraints:
      '0 至 1；FRED DGS10 2026-10-15 = 0.051；国债收益代理，非组合票息或额外回报。',
  },
  'people.domicile': {
    description:
      '家庭所得税定居地：美国或中国。一国覆盖一人或两人。定居中国时，非美国公民的投资收益、租金和房产收益从第一年起缴纳中国税，并抵免美国税；美国公民假定一直享受六年免税，不缴中国税。定居美国时不缴中国税。',
    omission: REQUIRED,
    constraints: '全家同一国；定居中国时，中国对每位非美国公民征税。',
  },
  'people.filing_status': {
    description:
      '两人家庭申报美国个人所得税的方式。分别申报（MFS）：公民按夫妻分别申报，非公民按非居民外国人（NRA）申报。联合申报（MFJ）：两人收入合并为一份夫妻联合申报表，非公民配偶因此按美国税务居民纳税（依据 IRC §6013(g) 的选择；现实中该选择在撤销前持续有效，撤销后不能再次选择）。联合申报时，非公民的中国税抵免额为联合所得税乘以其在申报表总收入中、中国同样征税部分所占的比例。',
    omission: '可选；两人家庭省略时为分别申报（MFS）；一人家庭不适用',
    constraints:
      '联合申报（MFJ）需要两人且至少一人是美国公民；两位非公民不能联合申报。',
  },
  'people.A.birth_year': {
    description:
      '成员 A 的出生年份。年龄按日历年而非确切生日计算，决定退休账户支取、医疗冲击概率、福利时点，以及由谁设定最高年龄终点。',
    omission: REQUIRED,
    constraints: '起始年龄 18 至 100；实际为 1986 年化占位。',
  },
  'people.A.sex': {
    description:
      '成员 A 的描述性性别。所有人存活至同一规划终点，因此该选择不改变寿命、医疗概率或财务计算。',
    omission: '选填描述值；不影响计算',
    constraints: 'M 为男，F 为女；全家寿命采用同一固定期限。',
  },
  'people.A.us_citizen': {
    description:
      '成员 A 是否为美国公民；不勾选表示非公民。公民适用美国居民税务规则。目前所有非公民（包括绿卡持有人）均按美国非居民外籍人士（NRA）征税。',
    omission: '不勾选表示非公民',
    constraints: '公民适用居民分支；非公民（包括绿卡持有人）适用 NRA 分支。',
  },
  'people.A.us_income_tax_status': {
    description:
      '成员 A 的美国所得税待遇；省略时按公民身份推导：公民为居民，非公民（包括绿卡持有人）为非居民（NRA）。明确填写的值须符合该规则；未确定则阻止运行。',
    omission: '省略时按公民身份推导；明确的矛盾仍会阻止运行',
    constraints:
      '公民 → 居民；非公民（包括绿卡持有人）→ 非居民（NRA）。未实现居民外籍人士分支。',
  },
  'people.A.pension.annual': {
    description:
      '成员 A 每年的养老金或年金给付（按今日美元计），开始后作为可支出资金收取。按美国普通所得征税，本模型中中国永不征税。填 0 表示没有养老金。',
    omission: OPTIONAL,
    constraints: '按今日美元计的年给付额；0 表示无。',
  },
  'people.A.pension.start_age': {
    description:
      '成员 A 的养老金或年金开始给付的年龄；在达到该年龄的当年首次发放。此后每年给付，直至规划终点。',
    omission: OPTIONAL,
    constraints: '达到该年龄的当年首次发放；0 至 120。',
  },
  'people.A.pension.cola': {
    description:
      '成员 A 的养老金或年金是否每年随美国通胀上调。开启则跟随生活成本；关闭则每年发放相同的名义金额。',
    omission: OPTIONAL,
    constraints: '开启跟随美国 CPI；关闭每年名义金额不变。',
  },
  'people.B.birth_year': {
    description:
      '成员 B 的出生年份。年龄按日历年而非确切生日计算，决定退休账户支取、医疗冲击概率、福利时点，以及由谁设定最高年龄终点。',
    omission: REQUIRED,
    constraints: '起始年龄 18 至 100；实际为 1986 年化占位。',
  },
  'people.B.sex': {
    description:
      '成员 B 的描述性性别。所有人存活至同一规划终点，因此该选择不改变寿命、医疗概率或财务计算。',
    omission: '选填描述值；不影响计算',
    constraints: 'M 为男，F 为女；全家寿命采用同一固定期限。',
  },
  'people.B.us_citizen': {
    description:
      '成员 B 是否为美国公民；不勾选表示非公民。公民适用美国居民税务规则。目前所有非公民（包括绿卡持有人）均按美国非居民外籍人士（NRA）征税。',
    omission: '不勾选表示非公民',
    constraints: '公民适用居民分支；非公民（包括绿卡持有人）适用 NRA 分支。',
  },
  'people.B.us_income_tax_status': {
    description:
      '成员 B 的美国所得税待遇；省略时按公民身份推导：公民为居民，非公民（包括绿卡持有人）为非居民（NRA）。明确填写的值须符合该规则；未确定则阻止运行。',
    omission: '省略时按公民身份推导；明确的矛盾仍会阻止运行',
    constraints:
      '公民 → 居民；非公民（包括绿卡持有人）→ 非居民（NRA）。未实现居民外籍人士分支。',
  },
  'people.B.pension.annual': {
    description:
      '成员 B 每年的养老金或年金给付（按今日美元计），开始后作为可支出资金收取。按美国普通所得征税，本模型中中国永不征税。填 0 表示没有养老金。',
    omission: OPTIONAL,
    constraints: '按今日美元计的年给付额；0 表示无。',
  },
  'people.B.pension.start_age': {
    description:
      '成员 B 的养老金或年金开始给付的年龄；在达到该年龄的当年首次发放。此后每年给付，直至规划终点。',
    omission: OPTIONAL,
    constraints: '达到该年龄的当年首次发放；0 至 120。',
  },
  'people.B.pension.cola': {
    description:
      '成员 B 的养老金或年金是否每年随美国通胀上调。开启则跟随生活成本；关闭则每年发放相同的名义金额。',
    omission: OPTIONAL,
    constraints: '开启跟随美国 CPI；关闭每年名义金额不变。',
  },
  'medical.age_growth': {
    description:
      '除医疗价格通胀外，因年龄增长的基础医疗预算年增长率。以小数输入：0.04 表示每年再增 4%。影响经常性医疗基数；冲击有自己的年龄概率，护理有自己的增长设置。',
    omission: OPTIONAL,
    constraints: '金额非负；增长系数有效。',
  },
  'medical.shock_enabled': {
    description:
      '允许每人发生随机大额医疗支出，作为经常性医疗基数之外的部分。关闭则移除冲击，保留基础医疗预算和已启用的晚年护理。',
    omission: OPTIONAL,
    constraints: '金额非负；增长系数有效。',
  },
  'medical.shock_prob_at_60': {
    description:
      '每人 60 岁时年度医疗冲击概率。以小数输入：0.02 表示每人每年 2%。翻倍年数设置调整年轻与年长概率，最高 100%。',
    omission: OPTIONAL,
    constraints: '0 至 1。',
  },
  'medical.shock_prob_doubling_years': {
    description:
      '年龄每增加多少年，个人年度医疗冲击概率翻倍。例如 8 表示 68 岁概率为 60 岁的两倍。年轻时概率更低，上限 100%。',
    omission: OPTIONAL,
    constraints: '大于 0。',
  },
  'medical.shock_median': {
    description:
      '每次医疗冲击金额，以今日家庭货币计，未计医疗价格通胀。每次冲击均为该通胀调整后金额。',
    omission: OPTIONAL,
    constraints: '金额非负；增长系数有效。',
  },
  'medical.late_life_care.enabled': {
    description:
      '最早出生者达到护理起始年龄后，计入配置的月护理费用。护理始终为额外医疗支出，持续到最后一个模拟年份，独立于已含医疗基数与随机冲击。',
    omission: OPTIONAL,
    constraints:
      '始终为额外医疗支出；从所选年龄开始持续到规划终点；月费 ≥0；实际增长 -0.5 至 0.5；跟随医疗价格指数。',
  },
  'medical.late_life_care.start_age': {
    description:
      '家庭月护理费用开始的年龄（含当年），按最早出生者计量。护理持续到模拟最后一年，无单独结束年龄。',
    omission: OPTIONAL,
    constraints:
      '始终为额外医疗支出；从所选年龄开始持续到规划终点；月费 ≥0；实际增长 -0.5 至 0.5；跟随医疗价格指数。',
  },
  'medical.late_life_care.monthly': {
    description:
      '家庭月护理费用，以今日人民币计。模拟在每个有效年度收取 12 个月，并按医疗价格通胀与护理实际增长调整。始终为基础年度预算之外的额外支出。',
    omission: OPTIONAL,
    constraints:
      '始终为额外医疗支出；从所选年龄开始持续到规划终点；月费 ≥0；实际增长 -0.5 至 0.5；跟随医疗价格指数。',
  },
  'medical.late_life_care.real_growth': {
    description:
      '护理金额在医疗价格通胀之外的年增长率。以小数输入：0.01 表示每年再增 1%。增长从模拟起点计量（含护理开始前的年份），因此录入金额仍为今日价格。',
    omission: OPTIONAL,
    constraints:
      '始终为额外医疗支出；从所选年龄开始持续到规划终点；月费 ≥0；实际增长 -0.5 至 0.5；跟随医疗价格指数。',
  },
  'budget.annual': {
    description:
      '家庭年度基础预算总额，以今日人民币计，含下方医疗金额。日常支出为该金额减去医疗费用部分。医疗只计一次。医疗冲击、护理、一次性支出与所得税可能需要额外资金。',
    omission: OPTIONAL,
    constraints:
      '≥0；家庭货币年度基础预算总额。日常支出为年度额减医疗费用，按定居地价格指数调整。',
  },
  'budget.included_health': {
    description:
      '两人合计年度基础医疗预算，以今日人民币计。已包含在年度预算中，不再重复计入。该部分随医疗价格通胀与年龄增长；预算其余部分随中国通胀增长。',
    omission: OPTIONAL,
    constraints:
      '≥0；家庭单一年度基础医疗预算；计入年度额一次，在冲击/护理之前。',
  },
  'budget.flex_enabled': {
    description:
      '允许非医疗预算随组合表现浮动。上年上涨时支出可上浮至上限，下跌时可下调至下限。医疗支出、冲击、护理与一次性支出永不浮动。',
    omission: OPTIONAL,
    constraints: '开启后非医疗预算随组合年份浮动。',
  },
  'budget.flex_cut': {
    description:
      '下跌年份后非医疗预算的最大下调比例（小数）：0.15 表示支出可降至计划的 85%。每个下跌年份在零与该上限之间随机抽取下调幅度。',
    omission: OPTIONAL,
    constraints: '0 至 1；下跌年份后的最大下调比例。',
  },
  'budget.flex_raise': {
    description:
      '上涨年份后非医疗预算的最大上浮比例（小数）：0.15 表示支出可升至计划的 115%。每个上涨年份在零与该上限之间随机抽取上浮幅度。',
    omission: OPTIONAL,
    constraints: '0 至 1；上涨年份后的最大上浮比例。',
  },
  'one_time[].name': {
    description: '该一次性支出的标签，如搬迁或购车。标签便于识别，不影响计算。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'one_time[].year': {
    description: '支付该费用日历年，仅支付一次。模拟路径到达该年才支付。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'one_time[].amount': {
    description:
      '一次性支出金额，以今日价格计，使用此处所选货币。人民币支出随中国通胀、美元支出随美国通胀增长到支付年份。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'one_time[].currency': {
    description:
      '录入金额的货币。人民币支出跟随中国通胀；美元支出跟随美国通胀，并按当年汇率折人民币报告。新建费用默认为定居地货币。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'accounts[].name': {
    description:
      '该账户的固定标识：非退休流动资产用 brokerage，税后退休储蓄用 after_tax，税前退休储蓄用 pre_tax。支取顺序依此标识。盈余现金与房产出售所得恒入非退休流动资产。',
    omission: REQUIRED,
    constraints:
      '固定标识：brokerage、after_tax 或 pre_tax，按固定顺序；两人时每种退休标识先为 A、再为 B 各出现一次。',
  },
  'accounts[].type': {
    description:
      '固定的账户类型，与标识一致。证券账户为美元账户，对投资收益与已实现利得征税。税前为税前退休账户，支取征税并有支取规则。税后支取在美国和中国均免税。退休账户在其所有者达到支取年龄时开放。',
    omission: REQUIRED,
    constraints:
      '按位置固定：先证券，再税后，再税前（两人时先 A 后 B）；与标识一致。',
  },
  'accounts[].owner': {
    description:
      '拥有该退休账户的唯一成员；退休账户从不共有。支取年龄、最低强制分配、提前支取罚款与支取税都按该所有者计算。',
    omission: '仅退休账户选填（缺省为 A）；非退休流动资产禁用',
    constraints:
      '按位置固定：两人时税后与税前账户各先为 A、再为 B；一人时所有退休账户均属 A。',
  },
  'accounts[].balance': {
    description:
      '账户起始市值，美元。是未来缴税前的全额余额，按所选资产配置分配。证券账户的税务成本基础恒等于该余额。每个退休账户归其所有者；非退休流动资产按成员 A 的份额拆分。',
    omission: REQUIRED,
    constraints: STRICT,
  },
  'accounts[].share_A': {
    description:
      '登记在成员 A 名下的非退休流动资产比例，填小数：0.7 表示 A 占 70%、B 占 30%。股息、利息与利得按所有者征税，因此仅当 A 与 B 的美国税务身份不同时，此拆分才有影响。',
    omission: '仅非退休流动资产选填（缺省为 0.5）；退休账户禁用',
    constraints:
      '0 至 1。仅当 A 与 B 的美国税务身份不同时使用；否则两人时为 0.5，一人时为 1。',
  },
  'accounts[].allocation.us_stocks': {
    description:
      '该证券或退休账户投资美股的比例。60% 填 0.60，不要填 60。三个配置比例之和须为 1。决定起始余额、新存入与年度再平衡目标。各资产收益处理固定：股票付合格股息，债券付票息且出售零利得，现金赚货币市场利息。',
    omission: '单个资产键缺省为 0；三个账户均须配资产',
    constraints: '≥0；为三键子集；和为 1（±1e-6）。',
  },
  'accounts[].allocation.us_bonds': {
    description:
      '该证券或退休账户投资美债的比例。60% 填 0.60，不要填 60。三个配置比例之和须为 1。决定起始余额、新存入与年度再平衡目标。各资产收益处理固定：股票付合格股息，债券付票息且出售零利得，现金赚货币市场利息。',
    omission: '单个资产键缺省为 0；三个账户均须配资产',
    constraints: '≥0；为三键子集；和为 1（±1e-6）。',
  },
  'accounts[].allocation.usd_cash': {
    description:
      '该证券或退休账户持有美元现金的比例。60% 填 0.60，不要填 60。三个配置比例之和须为 1。决定起始余额、新存入与年度再平衡目标。各资产收益处理固定：股票付合格股息，债券付票息且出售零利得，现金赚货币市场利息。',
    omission: '单个资产键缺省为 0；三个账户均须配资产',
    constraints: '≥0；为三键子集；和为 1（±1e-6）。',
  },
  'accounts[].rule_of_55': {
    description:
      '声明该税前退休账户符合模型的 55 岁规则豁免。允许 55 岁起支取而无提前支取罚款，普通支取所得税照常。这不是适用于所有 IRA 或前雇主账户的通用豁免。',
    omission: '仅税前；其他类型禁用',
    constraints: '声明的合格条件；请核实豁免与罚款处理。',
  },
  'accounts[].allow_early_trad': {
    description:
      '允许在模型正常支取年龄 60 岁之前从该税前退休账户支取。此类支取可能产生普通所得税与提前支取罚款，除非适用配置的 55 岁规则豁免。不解锁税后提前支取。',
    omission: '仅税前；其他类型禁用',
    constraints: '声明的提前支取；请核实豁免与罚款处理。',
  },
  'withdrawals.last_resort_property_sale': {
    description:
      '当账户支取无法满足现金需求时，允许模型尝试出售房产，包括标记为持有的房产。关闭则不会仅为弥补缺口而出售房产。若过户成本与房贷需要无法负担的额外现金，出售可能失败。',
    omission: OPTIONAL,
    constraints: '缺省启用兜底出售；不勾选则禁用。',
  },
  'properties[].id': {
    description:
      '该美国房产的唯一持久标识。每位业主的份额按其本人的美国税务身份征税；无外国业主（FIRPTA）预扣。',
    omission: REQUIRED,
    constraints: 'ID 唯一持久非空；仅限美国不动产。',
  },
  'properties[].share_A': {
    description:
      '房产的所有者：成员 A（1）、成员 B（0）或两人平均（0.5）。租金、基础与利得按所有者征税。',
    omission: '选填；缺省时两人为平均共有，一人为成员 A',
    constraints: '1（成员 A）、0（成员 B）或 0.5（两人平均）；一人家庭为 1。',
  },
  'properties[].value': {
    description:
      '房产起始市值（美元），未扣房贷。房产净值为市值减未偿贷款。持有房产跟随抽样的美国房价回报，无溢价或个体价格噪声。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].cost_basis': {
    description:
      '房产原始美元税务基础总额，未扣已提折旧。按所有权份额拆分。与折旧和出售费用共同决定出售的美国应税利得或亏损。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].land_share': {
    description:
      '房产税务基础中归属土地的比例，土地不折旧。20% 土地、80% 房屋填 0.20。只有房屋部分适用模型的年度出租折旧。',
    omission: OPTIONAL,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].depreciation_taken': {
    description:
      '模拟开始前已申报的折旧总额（美元）。调减美国税务调整基础与房屋剩余折旧。因而增加出售利得；该利得按资本利得税率征税，没有单独的 25% 税率。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].mortgage_balance': {
    description:
      '起始未偿房贷本金（美元）。调减房产净值。房贷还款减少可用租金现金，出售时须偿还剩余贷款。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].mortgage_rate': {
    description:
      '固定年房贷利率。以小数输入：0.04 表示 4%。与贷款余额和剩余年限共同计算年供、利息与本金偿还。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].mortgage_years_left': {
    description:
      '房贷剩余期限（年）。与起始余额和利率共同决定年度等额还款。正房贷余额须配正剩余期限。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].rent_monthly': {
    description:
      '月租金总额（今日美元），费用前，假设满租。模型将其年化，应用美国通胀与租金实际增长，再扣运营成本与房贷还款。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].maintenance_annual': {
    description:
      '年度维护成本（今日美元），管理与维护合一。随美国通胀增长，从租金现金流与租金收入计算中扣除。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].property_tax_annual': {
    description:
      '起始年度房产税账单（美元）。未来账单跟随建模房价变动。是运营费用，独立于租金所得税或出售税。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].insurance_annual': {
    description:
      '年度房产保险（今日美元）。随美国通胀增长，作为出租运营费用扣除。是财产保险，独立于家庭医疗预算。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].hoa_monthly': {
    description:
      '月业主协会费（今日美元）。模型每年收取 12 个月，随美国通胀上调，从租金现金流中扣除。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].rent_real_growth': {
    description:
      '美国通胀之外的年度租金增长。仅跟随通胀填 0，每年再增 1% 填 0.01。负值表示租金跑输通胀。',
    omission: OPTIONAL,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].selling_cost': {
    description:
      '出售费用，按房产毛售价比例。6% 填 0.06。费用调减过户现金与计算出售利得的净价；房贷偿还另计。',
    omission: OPTIONAL,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].label': {
    description:
      '该房产的可选提示名称，例如地址。仅在编辑器中显示，绝不影响模拟。',
    omission: '选填；可留空不命名',
    constraints: '仅供显示的自由文本；绝不影响模拟。',
  },
  'properties[].strategy': {
    description:
      '持有则保留房产，除非启用兜底出售且需要现金。按年出售在指定日历年尝试出售。路径提前结束则无法完成后续出售。',
    omission: REQUIRED,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
  'properties[].sell_year': {
    description:
      '策略为按年出售时，首次尝试出售该房产的日历年。若无法成交，持有期间可在后续年份再试。其他策略忽略此设置；已结束的路径无法出售。',
    omission: OPTIONAL,
    constraints: '见规范 §5.8/9.2；金额 ≥0，系数有效，比例在 [0,1]。',
  },
};

const zhUI = { ...zhUI1, ...zhUI2 } satisfies Record<MessageKey, string>;

export const zh: Localization = {
  code: 'zh',
  intlLocale: 'zh-CN',
  nativeName: '中文',
  ui: zhUI,
  fields: zhFields,
  labels: zhLabels,
  enums: zhEnums,
  units: zhUnits,
};
