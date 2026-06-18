export const navItems = [
  { id: 'overview', label: '总览', description: 'Overview' },
  { id: 'components', label: '组件包', description: 'Components' },
  { id: 'showcase', label: '展示场', description: 'Showcase' },
  { id: 'templates', label: '页面模板', description: 'Templates' },
  { id: 'ai-rules', label: '给 AI 的规则', description: 'AI Rules' },
  { id: 'starter', label: '快速开始', description: 'Starter' },
];

export const componentGroups = [
  { name: 'Data Display', count: 12, status: 'Draft', examples: ['MetricCard', 'DataTable', 'Timeline'] },
  { name: 'Form Controls', count: 9, status: 'Draft', examples: ['FilterBar', 'SegmentedControl', 'FieldSet'] },
  { name: 'Operations', count: 7, status: 'Draft', examples: ['ActionBar', 'BatchToolbar', 'ConfirmDialog'] },
  { name: 'AI Widgets', count: 6, status: 'Planned', examples: ['PromptPanel', 'InsightCard', 'AgentTrace'] },
];

export const componentDocs = [
  {
    id: 'page-header',
    group: 'Layout Components',
    name: 'PageHeader',
    title: '页面头部',
    definition: '页面级标题与主操作区域，用于说明当前页面对象、业务上下文和主要动作。',
    description: '页面级标题与主操作区域，用于说明当前页面对象、业务上下文和主要动作。',
    scenario: '用于 AI 标签管理页顶部，展示页面标题、说明，以及查看搭建规则、导出标签、新建标签规则等动作。',
    states: ['Default', 'With Actions', 'With Description'],
    rules: ['中文标题在左，英文辅助标题在右', '主按钮最多一个', '页面说明必须解释业务对象和操作目标'],
    code: '<PageHeader title="AI 标签管理" titleEn="AI Tag Management" actions={actions} />',
  },
  {
    id: 'metric-card',
    group: 'Data Display Components',
    name: 'MetricCard',
    title: '指标卡片',
    definition: '用于展示核心业务指标、趋势和补充说明，是 B 端总览与管理页的第一层信息摘要。',
    description: '用于展示核心业务指标、趋势和补充说明，是 B 端总览与管理页的第一层信息摘要。',
    scenario: '适合放在页面顶部，用于展示标签总量、启用标签、平均置信度、待复核数量等关键数据。',
    states: ['Default', 'Trend Up', 'Warning'],
    rules: ['只展示一个主指标', '趋势文案保持短句', '同组 MetricCard 高度一致'],
    code: '<MetricCard label="标签总量" value="1,284" trend="+86 本周" />',
  },
  {
    id: 'filter-bar',
    group: 'Form Components',
    name: 'FilterBar',
    title: '筛选区',
    definition: '集中承载列表页筛选条件和状态切换入口，帮助用户快速缩小数据范围。',
    description: '承载列表页筛选条件和状态切换入口，帮助用户快速缩小数据范围。',
    scenario: '用于 DataTable 上方，组合 Select、Input、状态切换和查询/重置动作。',
    states: ['Default', 'Focused', 'Filtered'],
    rules: ['筛选项按业务优先级从左到右排列', '输入控件高度统一', '状态切换不要打断筛选主流程'],
    code: '<FilterBar fields={["status", "source", "keyword"]} />',
  },
  {
    id: 'data-table',
    group: 'Data Display Components',
    name: 'DataTable',
    title: '数据表格',
    definition: '高密度展示结构化数据，是管理后台的核心信息浏览和操作区域。',
    description: '高密度展示结构化数据，是管理后台的核心操作区域。',
    scenario: '用于展示用户、AI 标签、来源、置信度、状态、更新时间和行内操作。',
    states: ['Default', 'Hover', 'Empty', 'Loading', 'Error'],
    rules: ['第一列放核心对象', '操作列固定在最右侧', '必须配套空/加载/错误状态'],
    code: '<DataTable columns={columns} dataSource={mockRows} rowKey="id" />',
  },
  {
    id: 'status-tag',
    group: 'Data Display Components',
    name: 'StatusTag',
    title: '状态标签',
    definition: '使用统一颜色和短文本表达业务状态，避免临时文本颜色造成语义混乱。',
    description: '用统一颜色和短文本表达业务状态，避免临时文本颜色造成语义混乱。',
    scenario: '用于表格状态列、详情页状态摘要、筛选结果说明。',
    states: ['Success', 'Warning', 'Neutral'],
    rules: ['状态文本不超过 4 个中文字符', '颜色只表达语义，不做装饰', '同一业务状态全站一致'],
    code: '<StatusTag status="review">待复核</StatusTag>',
  },
  {
    id: 'button',
    group: 'Form Components',
    name: 'Button',
    title: '按钮',
    definition: '触发页面级、区域级或行内操作的基础控件，按操作优先级区分主次。',
    description: '用于触发页面级、区域级或行内操作，按操作优先级区分主次。',
    scenario: '用于新建标签规则、导出标签、批量复核、查看、复核、停用等操作。',
    states: ['Primary', 'Secondary', 'Text', 'Disabled'],
    rules: ['每个操作区只保留一个主按钮', '危险操作不得使用主按钮样式', '行内操作使用文字按钮'],
    code: '<Button variant="primary">新建标签规则</Button>',
  },
  {
    id: 'input',
    group: 'Form Components',
    name: 'Input',
    title: '输入框',
    definition: '用于输入关键词、名称、ID 等短文本条件，常与 FilterBar 配合。',
    description: '用于输入关键词、名称、ID 等短文本条件，常与 FilterBar 配合。',
    scenario: '用于搜索用户、标签名称或业务对象 ID。',
    states: ['Default', 'Focus', 'Placeholder'],
    rules: ['必须提供明确 placeholder', '宽度跟随筛选区布局', '不要在输入框内承载复杂说明'],
    code: '<Input placeholder="用户 / 标签" />',
  },
  {
    id: 'select',
    group: 'Form Components',
    name: 'Select',
    title: '选择器',
    definition: '用于从有限枚举中选择筛选条件或配置项。',
    description: '用于从有限枚举中选择筛选条件或配置项。',
    scenario: '用于选择标签状态、标签来源、业务类型等枚举条件。',
    states: ['Default', 'Focus', 'Selected'],
    rules: ['默认项使用“全部”表达不过滤', '选项文案短且互斥', '同类枚举顺序保持稳定'],
    code: '<Select options={statusOptions} value="all" />',
  },
  {
    id: 'empty-state',
    group: 'Feedback Components',
    name: 'EmptyState',
    title: '空状态',
    definition: '当数据为空时提供明确反馈和下一步动作建议。',
    description: '当数据为空时提供明确反馈和下一步动作建议。',
    scenario: '用于表格没有匹配数据、筛选无结果、首次进入暂无配置时。',
    states: ['No Data', 'No Result', 'Guide Action'],
    rules: ['说明为什么为空', '提供下一步动作', '避免只显示空图标'],
    code: '<EmptyState title="暂无标签数据" description="调整筛选或新建规则" />',
  },
];

export const showcaseItems = [
  {
    id: 'login',
    title: '登录页',
    description: '适合 SaaS、企业工作台和内部系统的轻量身份入口。',
    components: ['AuthCard', 'FormField', 'PrimaryButton'],
    rule: '登录页只保留身份认证相关信息，避免在首屏堆叠复杂业务模块。',
    layout: 'Centered Auth',
  },
  {
    id: 'workspace',
    title: '个人工作台',
    description: '聚合待办、常用入口、指标概览和最近访问内容。',
    components: ['MetricCard', 'TaskList', 'QuickEntry'],
    rule: '工作台优先展示用户下一步动作，卡片密度高但分区必须清晰。',
    layout: 'Dashboard Grid',
  },
  {
    id: 'finance-dashboard',
    title: '财务数据看板',
    description: '展示收入、成本、利润趋势和关键经营数据。',
    components: ['KPIGroup', 'TrendChart', 'DataTable'],
    rule: '财务看板必须突出时间范围、指标口径和异常数据提示。',
    layout: 'Analytics Board',
  },
  {
    id: 'permission',
    title: '权限管理',
    description: '用于配置角色权限、成员范围和功能访问能力。',
    components: ['RoleTree', 'PermissionMatrix', 'MemberList', 'OperationLog'],
    rule: '权限页面必须明确角色上下文、权限动作含义和危险权限变更反馈。',
    layout: 'Permission Matrix',
  },
  {
    id: 'device-detail',
    title: '设备资产详情',
    description: '沉淀设备基础信息、运行状态、告警记录和操作日志。',
    components: ['InfoPanel', 'StatusBadge', 'Timeline'],
    rule: '详情页先给核心状态，再展开属性、关联资源和历史记录。',
    layout: 'Detail Tabs',
  },
  {
    id: 'ai-tag',
    title: 'AI 标签管理',
    description: '维护 AI 标签、规则命中、覆盖范围和启停状态。',
    components: ['TagEditor', 'RuleList', 'AuditPanel'],
    rule: 'AI 配置类页面必须明确规则来源、影响范围和最近更新时间。',
    layout: 'Config Center',
  },
];

export const templates = [
  {
    id: 'list-management',
    name: 'List Management Page',
    title: '列表管理页',
    description: '适用于高频数据检索、批量处理、状态审核和行内操作的后台页面。',
    structure: ['PageHeader', 'MetricCards', 'FilterBar', 'DataTable', 'Pagination', 'OperationModal'],
    scenarios: ['用户管理', '标签管理', '订单管理', '内容审核', '任务管理'],
    components: ['PageHeader', 'MetricCard', 'FilterBar', 'DataTable', 'StatusTag', 'EmptyState', 'LoadingState', 'ErrorState'],
    linkedDemo: 'AI 标签管理 Demo',
    prompt:
      '请基于 AI Ops DemoKit 的 List Management Page 模板，生成一个列表管理页。业务场景是 xxx。必须使用 PageHeader、MetricCards、FilterBar、DataTable、Pagination 和 OperationModal，数据使用 mockData 管理。',
  },
  {
    id: 'detail-dashboard',
    name: 'Detail Dashboard Page',
    title: '详情看板页',
    description: '适用于围绕单个核心对象展示状态、指标、属性分组和历史记录的详情页。',
    structure: ['DetailHeader', 'MetricCards', 'InfoBlocks', 'Tabs', 'OperationLog'],
    scenarios: ['用户详情', '设备详情', '资产详情', '订单详情'],
    components: ['DetailHeader', 'MetricCard', 'InfoBlock', 'Tabs', 'DataTable', 'OperationLog'],
    linkedDemo: '暂无关联 Demo',
    prompt:
      '请基于 AI Ops DemoKit 的 Detail Dashboard Page 模板，生成一个详情看板页。业务场景是 xxx。页面必须包含 DetailHeader、MetricCards、InfoBlocks、Tabs 和 OperationLog。',
  },
  {
    id: 'permission-matrix',
    name: 'Permission Matrix Page',
    title: '权限矩阵页',
    description: '适用于需要在角色、组织或成员维度上配置功能动作权限的页面。',
    structure: ['PageHeader', 'RoleTree', 'PermissionMatrix', 'MemberList', 'OperationLog'],
    scenarios: ['角色权限管理', '组织权限管理', '成员权限配置'],
    components: ['PageHeader', 'RoleTree', 'PermissionMatrix', 'StatusTag', 'OperationLog'],
    linkedDemo: '权限管理 Demo',
    prompt:
      '请基于 AI Ops DemoKit 的 Permission Matrix Page 模板，生成一个权限矩阵页。业务场景是 xxx。必须包含角色树、权限矩阵、成员列表和操作日志。',
  },
  {
    id: 'config-form',
    name: 'Config Form Page',
    title: '配置表单页',
    description: '适用于有明确保存动作、字段校验和分组配置的后台设置类页面。',
    structure: ['PageHeader', 'FormSection', 'ConfigForm', 'StickyFooterActions'],
    scenarios: ['活动配置', '策略配置', '系统设置', 'AI Prompt 配置'],
    components: ['PageHeader', 'FormSection', 'Input', 'Select', 'Switch', 'Textarea', 'Button'],
    linkedDemo: '暂无关联 Demo',
    prompt:
      '请基于 AI Ops DemoKit 的 Config Form Page 模板，生成一个配置表单页。业务场景是 xxx。必须包含 PageHeader、FormSection、ConfigForm 和 StickyFooterActions，并使用现有 Design Tokens。',
  },
];

export const aiRules = {
  pageStructures: [
    {
      type: '列表管理页',
      name: 'List Management Page',
      description: '用于用户管理、标签管理、订单管理、内容审核等高频数据管理场景。',
      required: ['PageHeader', 'FilterBar', 'DataTable', 'Pagination'],
      optional: ['MetricCards', 'OperationModal'],
    },
    {
      type: '详情页',
      name: 'Detail Page',
      description: '用于设备详情、用户详情、资产详情等需要先看状态再看明细的页面。',
      required: ['DetailHeader', 'InfoBlocks', 'Tabs', 'DetailTable 或 OperationLog'],
      optional: ['MetricCards'],
    },
    {
      type: '配置页',
      name: 'Config Page',
      description: '用于系统配置、规则配置、参数设置等需要提交保存的后台页面。',
      required: ['PageHeader', 'FormSection', 'ConfigForm', 'StickyFooterActions'],
      optional: [],
    },
  ],
  componentRules: [
    '页面标题必须使用 PageHeader',
    '指标数据必须使用 MetricCard',
    '筛选区域必须使用 FilterBar',
    '表格必须使用 DataTable',
    '状态必须使用 StatusTag',
    '空状态必须使用 EmptyState',
    '危险操作必须使用 ConfirmModal',
    '不允许为相同功能重复创建新组件',
  ],
  tableRules: [
    '第一列展示核心对象',
    '状态列必须使用 StatusTag',
    '操作列固定在最右侧',
    '超过 3 个操作时收纳到 More 菜单',
    '表格必须包含 Loading、Empty、Error 三种状态',
    '批量操作必须先选择数据',
    '表格上方必须有清晰的筛选区',
  ],
  formRules: [
    '长表单必须分组',
    '必填项必须有校验',
    '错误提示必须靠近对应字段',
    '保存按钮必须放在底部操作区',
    '危险修改必须二次确认',
    '提交中必须进入 Loading 状态，避免重复提交',
  ],
  statusRules: [
    { type: 'Success', tone: 'success', examples: '已完成、已确认、已启用' },
    { type: 'Warning', tone: 'warning', examples: '待处理、待审核、低置信度' },
    { type: 'Error', tone: 'error', examples: '失败、驳回、异常' },
    { type: 'Neutral', tone: 'neutral', examples: '已隐藏、已停用、未开始' },
    { type: 'Info', tone: 'info', examples: '进行中、同步中、处理中' },
  ],
  feedbackRules: {
    required: ['LoadingState', 'EmptyState', 'ErrorState'],
    emptyState: ['状态说明', '用户可以进行的下一步操作'],
    errorState: ['错误原因', '重试按钮'],
  },
  dos: [
    '使用现有 Design Tokens',
    '使用现有组件',
    '使用统一状态体系',
    '使用 mockData 管理假数据',
    '保持 B 端高信息密度',
  ],
  donts: [
    '不要重新定义一套颜色',
    '不要在页面里写一次性样式',
    '不要用纯文本表达状态',
    '不要省略空状态和错误态',
    '不要把多个复杂操作堆在表格行内',
  ],
  prompt:
    '请基于 AI Ops DemoKit 的 AI Rules，生成一个新的 B 端后台页面。页面类型是 xxx，业务场景是 xxx。必须使用现有组件和 Design Tokens，不允许重新定义样式。',
};

export const aiTagMetrics = [
  { label: '标签总量', value: '1,284', trend: '+86 本周' },
  { label: '启用标签', value: '936', trend: '72.9% 覆盖' },
  { label: '平均置信度', value: '91.6%', trend: '+3.2%' },
  { label: '待复核', value: '48', trend: '12 高优先级' },
];

export const aiTagRows = [
  {
    id: 'u-1024',
    user: '陈思远',
    userRole: '企业管理员',
    tag: '高价值客户',
    source: '行为模型',
    confidence: 96,
    status: 'enabled',
    updatedAt: '2026-06-18 14:20',
  },
  {
    id: 'u-1186',
    user: '李可',
    userRole: '财务分析师',
    tag: '预算敏感',
    source: '规则引擎',
    confidence: 88,
    status: 'enabled',
    updatedAt: '2026-06-18 11:45',
  },
  {
    id: 'u-1298',
    user: '周航',
    userRole: '运维负责人',
    tag: '风险关注',
    source: '异常检测',
    confidence: 79,
    status: 'review',
    updatedAt: '2026-06-17 19:32',
  },
  {
    id: 'u-1355',
    user: '王一诺',
    userRole: '产品经理',
    tag: '增长潜力',
    source: 'LLM 推理',
    confidence: 93,
    status: 'enabled',
    updatedAt: '2026-06-17 16:08',
  },
  {
    id: 'u-1402',
    user: '赵明',
    userRole: '安全审计',
    tag: '低活跃',
    source: '行为模型',
    confidence: 64,
    status: 'disabled',
    updatedAt: '2026-06-16 09:18',
  },
  {
    id: 'u-1517',
    user: '林然',
    userRole: '客户成功',
    tag: '续费风险',
    source: '规则引擎',
    confidence: 84,
    status: 'review',
    updatedAt: '2026-06-15 21:04',
  },
];

export const aiTagRecipe = {
  title: 'AI 标签管理页面搭建规则',
  titleEn: 'AI Tag Management Recipe',
  purpose: 'AI 标签管理页面用于管理系统从用户行为、内容互动、兴趣表达中提取出的标签数据。运营人员可以查看标签来源、置信度、审核状态，并对标签进行确认、隐藏、驳回等操作。',
  structure: ['PageHeader', 'MetricCards', 'FilterBar', 'DataTable', 'Feedback States'],
  components: [
    'PageHeader',
    'MetricCard',
    'FilterBar',
    'DataTable',
    'StatusTag',
    'ActionButton',
    'EmptyState',
    'LoadingState',
    'ErrorState',
  ],
  mockModel: `{
  id: "tag_1024",
  userName: "陈思远",
  userAvatar: "/mock/avatar-chen.png",
  tags: ["高价值客户", "活跃用户"],
  source: "行为模型",
  confidence: 96,
  status: "pending",
  updatedAt: "2026-06-18 14:20"
}`,
  states: [
    { name: '待审核', visual: 'Warning', detail: 'AI 已生成标签，但仍需要人工确认后才能进入正式业务流程。' },
    { name: '已确认', visual: 'Success', detail: '标签已通过审核，可用于筛选、推荐、风控或运营策略。' },
    { name: '已隐藏', visual: 'Neutral', detail: '标签不再对业务用户外显，但保留历史记录与审计信息。' },
    { name: '低置信度', visual: 'Warning', detail: '置信度低于页面阈值，需要提高视觉提示优先级并引导人工复核。' },
    { name: '已驳回', visual: 'Danger', detail: '标签被人工判定为无效，不再参与后续自动化决策。' },
  ],
  interactionRules: [
    '点击标签查看解释，展示标签来源、命中原因和最近证据。',
    '点击通过后状态变为已确认，并记录操作人和确认时间。',
    '点击隐藏后不再外显，但保留在审计与历史记录中。',
    '点击驳回后需要填写原因，原因进入后续模型评估样本。',
    '批量操作前必须选择数据，未选择时批量按钮不可直接执行。',
    '危险操作必须二次确认，例如隐藏、驳回、批量覆盖标签。',
  ],
  tableRules: [
    '第一列展示核心对象，本页固定为用户信息，并显示必要的二级描述。',
    '标签字段支持多个 Tag，超过展示宽度时折行或收纳。',
    '置信度使用数字和视觉提示，避免只用颜色表达风险。',
    '状态必须使用 StatusTag，禁止用普通文本或临时颜色表达状态。',
    '操作列固定在最右侧，保持查看、通过、隐藏、驳回等动作位置稳定。',
    '超过 3 个操作收纳进更多菜单，避免行内操作拥挤。',
    '表格必须包含 Loading、Empty、Error 三种反馈状态。',
  ],
  aiGenerationRules: [
    '页面必须使用 PageHeader + MetricCards + FilterBar + DataTable 的结构。',
    '状态展示必须使用 StatusTag。',
    '筛选条件必须集中在 FilterBar 中。',
    '表格操作必须放在最后一列。',
    '危险操作必须使用确认弹窗。',
    '页面必须包含空状态、加载态、错误态。',
    '不允许重新定义颜色和圆角，必须使用当前 Design Tokens。',
    '业务数据必须使用 mockData 文件统一管理。',
  ],
  prompt: `请基于当前 DemoKit 组件系统生成一个 B 端 AI 标签管理列表页。

页面结构必须为 PageHeader + MetricCards + FilterBar + DataTable，并包含 LoadingState、EmptyState、ErrorState。

表格字段包括：用户、AI 标签、标签来源、置信度、状态、更新时间、操作。标签字段支持多个 Tag，状态必须使用 StatusTag，操作列固定在最右侧。

交互规则包括：点击标签查看解释，点击通过后变为已确认，点击隐藏后不再外显，点击驳回后填写原因，批量操作前必须选择数据，危险操作必须二次确认。

要求：使用 mock data，不接后端；业务数据统一放在 mockData 文件；保持当前浅色 B 端 DemoKit 风格；不允许重新定义颜色、圆角或另写一套视觉样式。`,
};

export const permissionRoles = [
  {
    id: 'super-admin',
    name: '超级管理员',
    memberCount: 3,
    scope: '全局权限',
    description: '拥有系统全部功能和敏感操作权限，通常只分配给平台负责人。',
    status: 'enabled',
    updatedAt: '2026-06-18 10:24',
  },
  {
    id: 'ops-admin',
    name: '运营管理员',
    memberCount: 12,
    scope: '运营中心',
    description: '负责用户运营、标签配置、内容审核和数据导出等日常管理工作。',
    status: 'review',
    updatedAt: '2026-06-17 18:42',
  },
  {
    id: 'reviewer',
    name: '审核员',
    memberCount: 8,
    scope: '内容审核',
    description: '负责内容审核、标签复核和风险处置，限制系统设置权限。',
    status: 'enabled',
    updatedAt: '2026-06-16 15:30',
  },
  {
    id: 'analyst',
    name: '数据分析师',
    memberCount: 6,
    scope: '数据看板',
    description: '负责查看数据看板、导出分析数据和维护分析口径。',
    status: 'enabled',
    updatedAt: '2026-06-15 09:18',
  },
  {
    id: 'member',
    name: '普通成员',
    memberCount: 86,
    scope: '基础访问',
    description: '默认成员角色，仅保留基础查看能力，不允许执行危险操作。',
    status: 'disabled',
    updatedAt: '2026-06-12 11:06',
  },
];

export const permissionModules = ['用户管理', 'AI 标签管理', '内容审核', '数据看板', '权限配置', '系统设置'];

export const permissionActions = ['查看', '新增', '编辑', '删除', '审核', '导出'];

export const permissionMatrix = {
  'super-admin': {
    用户管理: ['查看', '新增', '编辑', '删除', '审核', '导出'],
    'AI 标签管理': ['查看', '新增', '编辑', '删除', '审核', '导出'],
    内容审核: ['查看', '新增', '编辑', '删除', '审核', '导出'],
    数据看板: ['查看', '新增', '编辑', '删除', '审核', '导出'],
    权限配置: ['查看', '新增', '编辑', '删除', '审核', '导出'],
    系统设置: ['查看', '新增', '编辑', '删除', '审核', '导出'],
  },
  'ops-admin': {
    用户管理: ['查看', '新增', '编辑', '导出'],
    'AI 标签管理': ['查看', '新增', '编辑', '审核', '导出'],
    内容审核: ['查看', '编辑', '审核'],
    数据看板: ['查看', '导出'],
    权限配置: ['查看'],
    系统设置: ['查看'],
  },
  reviewer: {
    用户管理: ['查看'],
    'AI 标签管理': ['查看', '审核'],
    内容审核: ['查看', '编辑', '审核'],
    数据看板: ['查看'],
    权限配置: [],
    系统设置: [],
  },
  analyst: {
    用户管理: ['查看', '导出'],
    'AI 标签管理': ['查看', '导出'],
    内容审核: ['查看'],
    数据看板: ['查看', '新增', '编辑', '导出'],
    权限配置: [],
    系统设置: [],
  },
  member: {
    用户管理: ['查看'],
    'AI 标签管理': ['查看'],
    内容审核: [],
    数据看板: ['查看'],
    权限配置: [],
    系统设置: [],
  },
};

export const permissionMembers = {
  'super-admin': [
    { name: '周明轩', email: 'mingxuan.zhou@example.com', department: '平台管理部', status: 'enabled', activeAt: '10 分钟前' },
    { name: '宋雨晴', email: 'yuqing.song@example.com', department: '信息安全部', status: 'enabled', activeAt: '32 分钟前' },
    { name: '邵一鸣', email: 'yiming.shao@example.com', department: '技术管理部', status: 'review', activeAt: '今天 09:18' },
  ],
  'ops-admin': [
    { name: '林若溪', email: 'ruoxi.lin@example.com', department: '用户运营部', status: 'enabled', activeAt: '5 分钟前' },
    { name: '陈知远', email: 'zhiyuan.chen@example.com', department: '增长运营部', status: 'enabled', activeAt: '28 分钟前' },
    { name: '顾南舟', email: 'nanzhou.gu@example.com', department: '内容运营部', status: 'review', activeAt: '今天 13:42' },
  ],
  reviewer: [
    { name: '唐嘉宁', email: 'jianing.tang@example.com', department: '审核中心', status: 'enabled', activeAt: '12 分钟前' },
    { name: '何子墨', email: 'zimo.he@example.com', department: '审核中心', status: 'enabled', activeAt: '今天 11:20' },
  ],
  analyst: [
    { name: '许清和', email: 'qinghe.xu@example.com', department: '数据分析部', status: 'enabled', activeAt: '1 小时前' },
    { name: '沈知夏', email: 'zhixia.shen@example.com', department: '经营分析部', status: 'enabled', activeAt: '昨天 18:10' },
  ],
  member: [],
};

export const permissionOperationLogs = [
  { operator: '周明轩', action: '启用“运营管理员”的 AI 标签管理导出权限', time: '2026-06-18 14:18', target: '运营管理员' },
  { operator: '宋雨晴', action: '移除“审核员”的系统设置查看权限', time: '2026-06-18 11:36', target: '审核员' },
  { operator: '陈知远', action: '复制“数据分析师”角色权限到临时分析组', time: '2026-06-17 19:22', target: '数据分析师' },
  { operator: '邵一鸣', action: '保存“普通成员”的基础访问权限', time: '2026-06-16 16:08', target: '普通成员' },
];

export const permissionRecipe = {
  title: '权限矩阵页面规则',
  titleEn: 'Permission Matrix Recipe',
  purpose: '用于管理角色、组织或功能权限，把角色上下文、功能模块和权限动作映射到一个可审计、可复核的矩阵页面。',
  structure: ['PageHeader', 'RoleTree', 'PermissionMatrix', 'Legend', 'OperationLog', 'ConfirmModal'],
  components: ['PageHeader', 'RoleTree', 'PermissionMatrix', 'StatusTag', 'ActionButton', 'OperationLog', 'ConfirmModal'],
  rules: [
    '页面必须先选择角色，再展示该角色的权限矩阵。',
    '矩阵行固定为功能模块，列固定为权限动作，不允许在同一页面混用其他维度。',
    '删除、系统设置、导出等高风险权限必须提供明显视觉区分和二次确认。',
    '保存、重置、复制角色必须放在右上角操作区，避免用户找不到全局动作。',
    '底部必须展示权限图例，解释已授权、未授权、继承权限和高风险权限。',
  ],
  prompt: `请基于当前 DemoKit 组件系统生成一个权限管理页面。

页面必须包含 PageHeader、左侧 RoleTree、右侧 PermissionMatrix、底部权限图例，以及保存、重置、复制角色按钮。

RoleTree 包含：超级管理员、运营管理员、审核员、数据分析师、普通成员。

PermissionMatrix 行为：用户管理、标签管理、内容审核、数据看板、系统设置；列为：查看、新增、编辑、删除、审核、导出。

要求使用 mock data，不接后端；保持浅色 B 端 DemoKit 风格；危险权限变更必须可识别并需要二次确认。`,
};
