import { useMemo, useState } from 'react';
import {
  aiRules,
  aiTagMetrics,
  aiTagRecipe,
  aiTagRows,
  componentDocs,
  navItems,
  permissionActions,
  permissionMatrix,
  permissionMembers,
  permissionModules,
  permissionOperationLogs,
  permissionRecipe,
  permissionRoles,
  showcaseItems,
  templates,
} from './data/mockData';

const pageMeta = {
  overview: {
    title: '总览',
    titleEn: 'Overview',
    subtitle: '面向 AI 生成 B 端页面的在线 DemoKit，先沉淀组件、模板和规则。',
  },
  components: {
    title: '组件包',
    titleEn: 'Components',
    subtitle: '按业务密度和交互职责组织的 B 端组件包。',
  },
  showcase: {
    title: '展示场',
    titleEn: 'Showcase',
    subtitle: '用真实运维场景串联组件，帮助 AI 理解组合方式。',
  },
  templates: {
    title: '页面模板',
    titleEn: 'Templates',
    subtitle: '可复用页面骨架，覆盖总览、详情、处置和分析场景。',
  },
  'ai-rules': {
    title: '给 AI 的页面生成规则',
    titleEn: 'AI Rules',
    subtitle: '给 Codex / AI Coding 工具使用的 B 端页面生成约束，减少随机设计和不一致交互。',
  },
  starter: {
    title: '快速开始',
    titleEn: 'Starter',
    subtitle: '从场景、模板、组件和 mock data 开始搭一个 B 端 Demo。',
  },
};

function App() {
  const [activePage, setActivePage] = useState('overview');
  const [activeDemoId, setActiveDemoId] = useState(null);
  const activeDemo = useMemo(
    () => showcaseItems.find((item) => item.id === activeDemoId),
    [activeDemoId],
  );
  const activeMeta = useMemo(() => {
    if (activePage === 'demo' && activeDemo) {
      return {
        title: activeDemo.title,
        titleEn: activeDemo.layout,
        subtitle: `${activeDemo.layout} / ${activeDemo.description}`,
      };
    }

    if (activePage === 'recipe') {
      if (activeDemoId === 'permission') {
        return {
          title: permissionRecipe.title,
          titleEn: permissionRecipe.titleEn,
          subtitle: '把权限管理 Demo 沉淀为可复用的权限矩阵页面规则。',
        };
      }

      return {
        title: aiTagRecipe.title,
        titleEn: aiTagRecipe.titleEn,
        subtitle: '把 AI 标签管理 Demo 沉淀为可复用的 B 端页面搭建规则。',
      };
    }

    return pageMeta[activePage];
  }, [activeDemo, activeDemoId, activePage]);

  const switchPage = (pageId) => {
    setActivePage(pageId);
    setActiveDemoId(null);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">AI</div>
          <div>
            <strong>AI Ops DemoKit</strong>
            <span>B-side Building Manual</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="主导航">
          {navItems.map((item) => (
            <button
              className={
                activePage === item.id
                  || ((activePage === 'demo' || activePage === 'recipe') && item.id === 'showcase')
                  ? 'nav-item active'
                  : 'nav-item'
              }
              key={item.id}
              onClick={() => switchPage(item.id)}
              type="button"
            >
              <span>{item.label}</span>
              <small>{item.description}</small>
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="breadcrumb">DemoKit / {activeMeta.title} / {activeMeta.titleEn}</div>
            <TitlePair level="h1" title={activeMeta.title} titleEn={activeMeta.titleEn} />
            <p>{activeMeta.subtitle}</p>
          </div>
          <div className="topbar-actions">
            <button className="ghost-button" type="button">Mock Data</button>
            <button className="primary-button" type="button">New Pattern</button>
          </div>
        </header>

        <section className="content-area">
          {activePage === 'overview' && <Overview />}
          {activePage === 'components' && <Components />}
          {activePage === 'showcase' && (
            <Showcase
              onOpenDemo={(demoId) => {
                setActiveDemoId(demoId);
                setActivePage('demo');
              }}
              onOpenRecipe={(demoId) => {
                setActiveDemoId(demoId);
                setActivePage('recipe');
              }}
            />
          )}
          {activePage === 'templates' && (
            <Templates
              onOpenAiTagDemo={() => {
                setActiveDemoId('ai-tag');
                setActivePage('demo');
              }}
            />
          )}
          {activePage === 'ai-rules' && <AIRules />}
          {activePage === 'starter' && <Starter />}
          {activePage === 'demo' && activeDemo && (
            <DemoPage
              demo={activeDemo}
              onBack={() => switchPage('showcase')}
              onOpenRecipe={(demoId) => {
                setActiveDemoId(demoId);
                setActivePage('recipe');
              }}
            />
          )}
          {activePage === 'recipe' && (
            activeDemoId === 'permission' ? (
              <PermissionRecipePage
                recipe={permissionRecipe}
                onBack={() => switchPage('showcase')}
                onOpenDemo={() => {
                  setActiveDemoId('permission');
                  setActivePage('demo');
                }}
              />
            ) : (
              <AiTagRecipePage
                recipe={aiTagRecipe}
                onBack={() => switchPage('showcase')}
                onOpenDemo={() => {
                  setActiveDemoId('ai-tag');
                  setActivePage('demo');
                }}
              />
            )
          )}
        </section>
      </main>
    </div>
  );
}

function Overview() {
  const coreModules = [
    {
      title: 'Components',
      subtitle: '组件包',
      description: '沉淀基础控件、业务组件和 AI 组件，让页面搭建有稳定积木可选。',
      meta: '4 groups',
    },
    {
      title: 'Showcase',
      subtitle: '展示场',
      description: '用智能告警、容量预测、变更风险等场景展示组件的组合方式。',
      meta: '3 demos',
    },
    {
      title: 'Starter',
      subtitle: '快速开始',
      description: '从业务场景、页面模板、组件选择到 mock data，快速生成可演示页面。',
      meta: '3 steps',
    },
  ];

  const capabilities = [
    { name: 'Design Tokens', detail: '颜色、字号、间距、圆角和阴影规范' },
    { name: 'Basic Components', detail: '按钮、表单、表格、标签和反馈控件' },
    { name: 'Business Components', detail: '指标卡、筛选栏、操作栏和流程组件' },
    { name: 'Page Templates', detail: '总览页、详情页、处置页和分析页骨架' },
    { name: 'AI Rules', detail: '密度、状态、交互和复用优先级规则' },
  ];

  return (
    <div className="overview-page">
      <section className="overview-hero">
        <div>
          <span className="eyebrow">AI-ready B-side Demo System</span>
          <h2>AI Ops DemoKit</h2>
          <p className="hero-subtitle">给 AI 的 B 端积木手册</p>
          <p className="hero-description">
            把运维类 B 端页面拆成可复用的设计 token、组件包、页面模板和搭建规则，让 AI 生成页面时有统一的结构、密度和交互边界。
          </p>
        </div>
        <div className="hero-summary" aria-label="DemoKit 状态摘要">
          <div><strong>05</strong><span>能力模块</span></div>
          <div><strong>03</strong><span>核心入口</span></div>
          <div><strong>100%</strong><span>Mock Data</span></div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          title="核心模块"
          titleEn="Core Modules"
          description="从组件、案例到快速开始，形成 AI 搭建 B 端页面的最短路径。"
        />
        <div className="module-grid">
          {coreModules.map((module) => (
            <article className="module-card" key={module.title}>
              <div className="module-card-top">
                <span>{module.meta}</span>
              </div>
              <h4>{module.title}</h4>
              <strong>{module.subtitle}</strong>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeading
          title="项目能力"
          titleEn="Capabilities"
          description="后续页面会围绕这些能力逐步补充真实样例和规则说明。"
        />
        <div className="capability-list">
          {capabilities.map((capability, index) => (
            <div className="capability-item" key={capability.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{capability.name}</strong>
                <p>{capability.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Components() {
  const [expandedId, setExpandedId] = useState('page-header');
  const groups = ['Layout Components', 'Data Display Components', 'Form Components', 'Feedback Components'];

  return (
    <div className="components-page">
      <section className="component-library-hero">
        <div>
          <TitlePair level="h2" title="Components 组件包" titleEn="Component Library" />
          <p>这些组件来自 AI 标签管理 Demo，可用于快速搭建类似的 B 端后台页面。</p>
        </div>
        <div className="component-summary">
          <strong>{componentDocs.length}</strong>
          <span>Demo Modules</span>
        </div>
      </section>

      <SectionHeading
        title="组件分组"
        titleEn="Component Groups"
        description="按页面布局、数据展示、表单输入和反馈状态整理当前 Demo 中已经出现的模块。"
      />

      {groups.map((group) => (
        <section className="component-group-section" key={group}>
          <div className="component-group-title">
            <strong>{group}</strong>
            <span>{componentDocs.filter((component) => component.group === group).length} components</span>
          </div>

          <div className="component-doc-grid">
            {componentDocs.filter((component) => component.group === group).map((component) => {
              const expanded = expandedId === component.id;

              return (
                <article className={expanded ? 'component-doc-card expanded' : 'component-doc-card'} key={component.id}>
                  <button
                    className="component-card-trigger"
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : component.id)}
                  >
                    <div className="component-doc-header">
                      <div>
                        <h3>{component.name}</h3>
                        <strong>{component.title}</strong>
                      </div>
                      <span>{expanded ? '收起' : '展开'}</span>
                    </div>
                    <p className="component-description">{component.definition}</p>
                  </button>

                  <div className="component-preview">
                    <ComponentPreview type={component.id} />
                  </div>

                  {expanded && (
                    <div className="component-detail-panel">
                      <div className="component-meta-grid">
                        <div>
                          <span>适用场景</span>
                          <p>{component.scenario}</p>
                        </div>
                        <div>
                          <span>状态或变体</span>
                          <div className="component-state-row">
                            {component.states.map((state) => (
                              <span className="tag" key={state}>{state}</span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="component-rule-list">
                        <span>使用规则</span>
                        {component.rules.map((rule) => (
                          <p key={rule}>{rule}</p>
                        ))}
                      </div>

                      <pre className="component-code-block">{component.code}</pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function ComponentPreview({ type }) {
  if (type === 'page-header') {
    return (
      <div className="preview-page-header">
        <div>
          <TitlePair level="h3" title="AI 标签管理" titleEn="AI Tag Management" />
          <p>维护用户 AI 标签、标签来源、模型置信度和启停状态。</p>
        </div>
        <div>
          <button className="ghost-button" type="button">导出标签</button>
          <button className="primary-button" type="button">新建规则</button>
        </div>
      </div>
    );
  }

  if (type === 'metric-card') {
    return (
      <div className="preview-metric-row">
        <div className="ai-metric-card">
          <span>标签总量</span>
          <strong>1,284</strong>
          <small>+86 本周</small>
        </div>
        <div className="ai-metric-card">
          <span>待复核</span>
          <strong>48</strong>
          <small>12 高优先级</small>
        </div>
      </div>
    );
  }

  if (type === 'filter-bar') {
    return (
      <div className="preview-filter-bar">
        <label><span>状态</span><select><option>全部状态</option></select></label>
        <label><span>来源</span><select><option>行为模型</option></select></label>
        <label><span>关键词</span><input placeholder="用户 / 标签" /></label>
        <button className="primary-button" type="button">查询</button>
      </div>
    );
  }

  if (type === 'data-table') {
    return (
      <div className="preview-table">
        <div><strong>用户</strong><strong>AI 标签</strong><strong>状态</strong><strong>操作</strong></div>
        <div><span>陈思远</span><span>高价值客户</span><StatusTag status="enabled" /><button type="button">查看</button></div>
        <div><span>周航</span><span>风险关注</span><StatusTag status="review" /><button type="button">复核</button></div>
      </div>
    );
  }

  if (type === 'status-tag') {
    return (
      <div className="preview-inline-row">
        <StatusTag status="enabled" />
        <StatusTag status="review" />
        <StatusTag status="disabled" />
      </div>
    );
  }

  if (type === 'button') {
    return (
      <div className="preview-inline-row">
        <button className="primary-button" type="button">主按钮</button>
        <button className="ghost-button" type="button">次按钮</button>
        <button className="text-button" type="button">文字按钮</button>
      </div>
    );
  }

  if (type === 'input') {
    return (
      <div className="preview-form-control">
        <label>
          <span>关键词</span>
          <input placeholder="用户 / 标签" />
        </label>
      </div>
    );
  }

  if (type === 'select') {
    return (
      <div className="preview-form-control">
        <label>
          <span>标签来源</span>
          <select><option>全部来源</option><option>LLM 推理</option></select>
        </label>
      </div>
    );
  }

  return (
    <div className="preview-empty-state">
      <TableState type="empty" title="暂无标签数据" description="当前筛选条件下没有匹配数据。" />
    </div>
  );
}

function Showcase({ onOpenDemo, onOpenRecipe }) {
  const [visibleRuleId, setVisibleRuleId] = useState(null);

  return (
    <div className="showcase-page">
      <SectionHeading
        title="业务页面展示"
        titleEn="Business Pages"
        description="每个页面都用 mock 缩略图表达布局意图，并标注推荐组件和搭建规则。"
      />

      <div className="showcase-grid">
        {showcaseItems.map((item) => (
          <article className="showcase-card" key={item.id}>
            <div className={`showcase-thumb thumb-${item.id}`} aria-label={`${item.title} 缩略图`}>
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="showcase-card-body">
              <div className="showcase-card-heading">
                <h4>{item.title}</h4>
                <span>{item.layout}</span>
              </div>
              <p>{item.description}</p>
              <div className="component-row" aria-label="使用组件">
                {item.components.map((component) => (
                  <span className="tag" key={component}>{component}</span>
                ))}
              </div>
              {visibleRuleId === item.id && (
                <div className="showcase-rule">
                  <strong>搭建规则</strong>
                  <p>{item.rule}</p>
                </div>
              )}
              <div className="card-actions">
                <button className="primary-button" type="button" onClick={() => onOpenDemo(item.id)}>
                  页面预览
                </button>
                {(item.id === 'ai-tag' || item.id === 'permission') && (
                  <button className="ghost-button" type="button" onClick={() => onOpenRecipe(item.id)}>
                    查看规则
                  </button>
                )}
                <button
                  className="ghost-button"
                  type="button"
                  onClick={() => setVisibleRuleId(visibleRuleId === item.id ? null : item.id)}
                >
                  展开规则
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function DemoPage({ demo, onBack, onOpenRecipe }) {
  if (demo.id === 'ai-tag') {
    return <AiTagDemoPage demo={demo} onBack={onBack} onOpenRecipe={() => onOpenRecipe('ai-tag')} />;
  }

  if (demo.id === 'permission') {
    return <PermissionDemoPage demo={demo} onBack={onBack} />;
  }

  return (
    <div className="demo-page">
      <div className="demo-toolbar">
        <button className="ghost-button" type="button" onClick={onBack}>返回展示场</button>
        <span>{demo.layout}</span>
      </div>

      <section className="demo-shell">
        <header className="demo-header">
          <div>
            <TitlePair level="h2" title={demo.title} titleEn="Page Preview" />
            <p>{demo.description}</p>
          </div>
          <button className="primary-button" type="button">Mock Action</button>
        </header>

        <div className="demo-content">
          <aside className="demo-side-panel">
            <strong>使用组件</strong>
            {demo.components.map((component) => (
              <span className="tag" key={component}>{component}</span>
            ))}
          </aside>
          <div className="demo-main-panel">
            <div className={`demo-preview thumb-${demo.id}`}>
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="showcase-rule">
              <strong>AI 搭建规则</strong>
              <p>{demo.rule}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function AiTagDemoPage({ demo, onBack, onOpenRecipe }) {
  const [viewState, setViewState] = useState('data');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');

  const filteredRows = useMemo(() => aiTagRows.filter((row) => {
    const matchStatus = statusFilter === 'all' || row.status === statusFilter;
    const matchSource = sourceFilter === 'all' || row.source === sourceFilter;

    return matchStatus && matchSource;
  }), [sourceFilter, statusFilter]);

  const rowsToRender = viewState === 'empty' ? [] : filteredRows;

  return (
    <div className="demo-page ai-tag-demo">
      <div className="demo-toolbar">
        <button className="ghost-button" type="button" onClick={onBack}>返回展示场</button>
        <span>{demo.layout}</span>
      </div>

      <section className="demo-shell">
        <header className="ai-page-header">
          <div>
            <TitlePair level="h2" title="AI 标签管理" titleEn="AI Tag Management" />
            <p>维护用户 AI 标签、标签来源、模型置信度和启停状态，支持运营与风控场景快速复核。</p>
          </div>
          <div className="ai-page-actions">
            <button className="ghost-button" type="button" onClick={onOpenRecipe}>查看搭建规则</button>
            <button className="ghost-button" type="button">导出标签</button>
            <button className="primary-button" type="button">新建标签规则</button>
          </div>
        </header>

        <div className="ai-demo-content">
          <div className="ai-metric-grid">
            {aiTagMetrics.map((metric) => (
              <div className="ai-metric-card" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.trend}</small>
              </div>
            ))}
          </div>

          <section className="ai-filter-bar" aria-label="筛选区">
            <label>
              <span>状态</span>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="all">全部状态</option>
                <option value="enabled">已启用</option>
                <option value="review">待复核</option>
                <option value="disabled">已停用</option>
              </select>
            </label>
            <label>
              <span>标签来源</span>
              <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)}>
                <option value="all">全部来源</option>
                <option value="行为模型">行为模型</option>
                <option value="规则引擎">规则引擎</option>
                <option value="异常检测">异常检测</option>
                <option value="LLM 推理">LLM 推理</option>
              </select>
            </label>
            <label>
              <span>关键词</span>
              <input placeholder="用户 / 标签" />
            </label>
            <div className="state-switcher" aria-label="状态切换入口">
              {[
                ['data', '正常'],
                ['empty', '空状态'],
                ['loading', '加载'],
                ['error', '错误'],
              ].map(([state, label]) => (
                <button
                  className={viewState === state ? 'state-button active' : 'state-button'}
                  key={state}
                  type="button"
                  onClick={() => setViewState(state)}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="ai-table-card">
            <div className="ai-table-title">
              <div>
                <TitlePair level="h3" title="用户 AI 标签列表" titleEn="Data Table" />
                <p>共 {filteredRows.length} 条 mock 记录，当前视图：{getViewStateLabel(viewState)}</p>
              </div>
              <button className="ghost-button" type="button">批量复核</button>
            </div>

            {viewState === 'loading' && <TableState type="loading" title="正在加载标签数据" description="模拟接口请求中，用于校验表格加载状态。" />}
            {viewState === 'error' && <TableState type="error" title="数据加载失败" description="请检查筛选条件或稍后重试，这是一个 mock 错误状态。" />}
            {viewState !== 'loading' && viewState !== 'error' && rowsToRender.length === 0 && (
              <TableState type="empty" title="暂无标签数据" description="当前筛选条件下没有匹配的用户标签，可调整筛选或新建规则。" />
            )}
            {viewState === 'data' && rowsToRender.length > 0 && <AiTagTable rows={rowsToRender} />}
          </section>
        </div>
      </section>
    </div>
  );
}

function PermissionDemoPage({ demo, onBack }) {
  const [activeRoleId, setActiveRoleId] = useState('ops-admin');
  const [draftMatrix, setDraftMatrix] = useState(() => clonePermissionMatrix(permissionMatrix));
  const [isDirty, setIsDirty] = useState(false);
  const [saveState, setSaveState] = useState('idle');
  const [confirmChange, setConfirmChange] = useState(null);
  const activeRole = permissionRoles.find((role) => role.id === activeRoleId);
  const activePermissions = draftMatrix[activeRoleId] || {};
  const activeMembers = permissionMembers[activeRoleId] || [];

  const togglePermission = (module, action) => {
    const risky = action === '删除' || module === '权限配置' || module === '系统设置';

    if (risky) {
      setConfirmChange({ module, action });
      return;
    }

    applyPermissionChange(module, action);
  };

  const applyPermissionChange = (module, action) => {
    setDraftMatrix((current) => {
      const next = clonePermissionMatrix(current);
      const currentActions = next[activeRoleId]?.[module] || [];
      const exists = currentActions.includes(action);
      next[activeRoleId] = {
        ...next[activeRoleId],
        [module]: exists
          ? currentActions.filter((item) => item !== action)
          : [...currentActions, action],
      };

      return next;
    });
    setIsDirty(true);
    setSaveState('idle');
  };

  const handleSave = () => {
    if (!isDirty) return;
    setSaveState('success');
    setIsDirty(false);
  };

  const handleReset = () => {
    setDraftMatrix(clonePermissionMatrix(permissionMatrix));
    setIsDirty(false);
    setSaveState('idle');
  };

  return (
    <div className="demo-page permission-demo">
      <div className="demo-toolbar">
        <button className="ghost-button" type="button" onClick={onBack}>返回展示场</button>
        <span>{demo.layout}</span>
      </div>

      <section className="permission-shell">
        <header className="permission-header">
          <div>
            <TitlePair level="h2" title="权限管理" titleEn="Permission Matrix" />
            <p>管理不同角色在系统中的功能访问权限，支持查看、编辑、审核、导出等权限配置。</p>
          </div>
          <div className="permission-actions">
            <button className="ghost-button" type="button">新建角色</button>
            <button className="ghost-button" type="button">复制角色</button>
            <button className="primary-button" type="button" disabled={!isDirty} onClick={handleSave}>保存修改</button>
          </div>
        </header>

        {(isDirty || saveState === 'success') && (
          <div className={isDirty ? 'permission-alert warning' : 'permission-alert success'}>
            <strong>{isDirty ? '有未保存修改' : '保存成功'}</strong>
            <span>{isDirty ? '权限变更尚未保存，离开前请保存或重置。' : '当前角色权限已保存到 mock 状态。'}</span>
            {isDirty && <button className="ghost-button" type="button" onClick={handleReset}>重置</button>}
          </div>
        )}

        <div className="permission-content">
          <RoleTree roles={permissionRoles} activeRoleId={activeRoleId} onSelect={setActiveRoleId} />

          <section className="permission-main">
            <PermissionRoleSummary role={activeRole} />

            <PermissionMatrix
              actions={permissionActions}
              modules={permissionModules}
              permissions={activePermissions}
              onToggle={togglePermission}
            />

            <div className="permission-detail-grid">
              <MemberList members={activeMembers} />
              <OperationLog logs={permissionOperationLogs} />
            </div>

            <div className="permission-legend">
              <div><span className="legend-dot granted" /> 已授权</div>
              <div><span className="legend-dot denied" /> 未授权</div>
              <div><span className="legend-dot risky" /> 高风险权限</div>
              <div><span className="legend-dot inherited" /> 未保存变更</div>
            </div>
          </section>
        </div>
      </section>

      {confirmChange && (
        <ConfirmModal
          title="确认修改高风险权限"
          description={`${activeRole.name} 的「${confirmChange.module} / ${confirmChange.action}」属于高风险权限，确认继续修改？`}
          onCancel={() => setConfirmChange(null)}
          onConfirm={() => {
            applyPermissionChange(confirmChange.module, confirmChange.action);
            setConfirmChange(null);
          }}
        />
      )}
    </div>
  );
}

function clonePermissionMatrix(matrix) {
  return Object.fromEntries(
    Object.entries(matrix).map(([roleId, modules]) => [
      roleId,
      Object.fromEntries(Object.entries(modules).map(([module, actions]) => [module, [...actions]])),
    ]),
  );
}

function RoleTree({ roles, activeRoleId, onSelect }) {
  return (
    <aside className="role-tree">
      <div className="role-tree-title">
        <strong>RoleTree 角色列表</strong>
        <span>{roles.length} roles</span>
      </div>
      {roles.map((role) => (
        <button
          className={role.id === activeRoleId ? 'role-node active' : 'role-node'}
          key={role.id}
          type="button"
          onClick={() => onSelect(role.id)}
        >
          <strong>{role.name}</strong>
          <span>{role.memberCount} 人 / {role.scope}</span>
          <small>{role.description}</small>
        </button>
      ))}
    </aside>
  );
}

function PermissionRoleSummary({ role }) {
  return (
    <div className="current-role-card">
      <div>
        <TitlePair level="h3" title={role.name} titleEn="Current Role" />
        <p>{role.description}</p>
      </div>
      <div className="role-summary-meta">
        <div><span>成员数量</span><strong>{role.memberCount}</strong></div>
        <div><span>最近更新</span><strong>{role.updatedAt}</strong></div>
        <div><span>权限状态</span><StatusTag status={role.status} /></div>
      </div>
    </div>
  );
}

function PermissionMatrix({ modules, actions, permissions, onToggle }) {
  return (
    <div className="permission-matrix-card">
      <div className="permission-section-title">
        <strong>PermissionMatrix 权限矩阵</strong>
        <span>{modules.length} modules / {actions.length} actions</span>
      </div>
      <div className="permission-matrix">
        <div className="matrix-row matrix-head">
          <strong>功能模块</strong>
          {actions.map((action) => <strong key={action}>{action}</strong>)}
        </div>
        {modules.map((module) => (
          <div className="matrix-row" key={module}>
            <strong>{module}</strong>
            {actions.map((action) => {
              const granted = permissions[module]?.includes(action);
              const risky = action === '删除' || module === '权限配置' || module === '系统设置';

              return (
                <label
                  className={[
                    'permission-cell',
                    granted ? 'granted' : 'denied',
                    risky ? 'risky' : '',
                  ].join(' ')}
                  key={action}
                  aria-label={`${module}-${action}`}
                >
                  <input
                    checked={Boolean(granted)}
                    type="checkbox"
                    onChange={() => onToggle(module, action)}
                  />
                  <span>{granted ? '已开' : '关闭'}</span>
                </label>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function MemberList({ members }) {
  return (
    <section className="permission-sub-card">
      <div className="permission-section-title">
        <strong>MemberList 成员列表</strong>
        <span>{members.length} members</span>
      </div>
      {members.length === 0 ? (
        <TableState type="empty" title="暂无成员" description="当前角色还没有关联成员，可复制角色或在成员管理中添加。" />
      ) : (
        <div className="member-list-table">
          <div className="member-list-head">
            <span>姓名</span>
            <span>邮箱</span>
            <span>部门</span>
            <span>状态</span>
            <span>最近活跃</span>
          </div>
          {members.map((member) => (
            <div className="member-list-row" key={member.email}>
              <strong>{member.name}</strong>
              <span>{member.email}</span>
              <span>{member.department}</span>
              <StatusTag status={member.status} />
              <span>{member.activeAt}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function OperationLog({ logs }) {
  return (
    <section className="permission-sub-card">
      <div className="permission-section-title">
        <strong>OperationLog 操作日志</strong>
        <span>{logs.length} records</span>
      </div>
      <div className="operation-log-list">
        {logs.map((log) => (
          <div className="operation-log-item" key={`${log.operator}-${log.time}`}>
            <strong>{log.operator}</strong>
            <p>{log.action}</p>
            <span>{log.time} / {log.target}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConfirmModal({ title, description, onCancel, onConfirm }) {
  return (
    <div className="confirm-modal-backdrop" role="presentation">
      <div className="confirm-modal" role="dialog" aria-modal="true" aria-label={title}>
        <strong>{title}</strong>
        <p>{description}</p>
        <div>
          <button className="ghost-button" type="button" onClick={onCancel}>取消</button>
          <button className="primary-button danger" type="button" onClick={onConfirm}>确认修改</button>
        </div>
      </div>
    </div>
  );
}

function AiTagTable({ rows }) {
  return (
    <div className="ai-table-wrap">
      <table className="ai-data-table">
        <thead>
          <tr>
            <th>用户</th>
            <th>AI 标签</th>
            <th>标签来源</th>
            <th>置信度</th>
            <th>状态</th>
            <th>更新时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <strong>{row.user}</strong>
                <span>{row.userRole}</span>
              </td>
              <td>{row.tag}</td>
              <td>{row.source}</td>
              <td>
                <div className="confidence-cell">
                  <span>{row.confidence}%</span>
                  <div><i style={{ width: `${row.confidence}%` }} /></div>
                </div>
              </td>
              <td><StatusTag status={row.status} /></td>
              <td>{row.updatedAt}</td>
              <td>
                <div className="row-actions">
                  <button type="button">查看</button>
                  <button type="button">复核</button>
                  <button type="button">停用</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusTag({ status }) {
  const statusMap = {
    enabled: ['已启用', 'success'],
    review: ['待复核', 'warning'],
    disabled: ['已停用', 'neutral'],
  };
  const [label, tone] = statusMap[status];

  return <span className={`ai-status-tag ${tone}`}>{label}</span>;
}

function TableState({ type, title, description }) {
  return (
    <div className={`table-state ${type}`}>
      <div aria-hidden="true" />
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}

function getViewStateLabel(viewState) {
  const labels = {
    data: '正常',
    empty: '空状态',
    loading: '加载状态',
    error: '错误状态',
  };

  return labels[viewState];
}

function AiTagRecipePage({ recipe, onBack, onOpenDemo }) {
  return (
    <div className="recipe-page">
      <div className="demo-toolbar">
        <button className="ghost-button" type="button" onClick={onBack}>返回展示场</button>
        <button className="primary-button" type="button" onClick={onOpenDemo}>查看 Demo</button>
      </div>

      <section className="recipe-hero">
        <div>
          <TitlePair level="h2" title={recipe.title} titleEn={recipe.titleEn} />
          <p>{recipe.purpose}</p>
        </div>
        <div className="recipe-meta">
          <span>Recipe</span>
          <strong>AI Ops</strong>
          <small>Reusable B-side page rules</small>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="页面用途"
          titleEn="Purpose"
          description="明确该页面管理的对象、业务角色和可执行动作。"
        />
        <div className="recipe-purpose-card">
          <p>{recipe.purpose}</p>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="页面结构"
          titleEn="Page Structure"
          description="按照从页面上下文到数据操作的顺序组织，保证 AI 生成页面时结构稳定。"
        />
        <div className="structure-flow">
          {recipe.structure.map((item, index) => (
            <div className="structure-node" key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="使用组件"
          titleEn="Components"
          description="当前 AI 标签管理 Demo 已使用的组件清单，生成同类页面时必须优先复用。"
        />
        <div className="recipe-chip-grid">
          {recipe.components.map((component) => (
            <span className="tag" key={component}>{component}</span>
          ))}
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="数据模型"
          titleEn="Data Model"
          description="AI 标签数据必须包含核心对象、标签结果、来源、置信度、状态与更新时间。"
        />
        <pre className="prompt-block">{recipe.mockModel}</pre>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="状态规则"
          titleEn="State Rules"
          description="标签状态需要业务语义明确，且可被表格、筛选和操作复用。"
        />
        <div className="recipe-state-list">
          {recipe.states.map((state) => (
            <div key={state.name}>
              <div className="state-title-row">
                <strong>{state.name}</strong>
                <span className="tag">{state.visual}</span>
              </div>
              <p>{state.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="交互规则"
          titleEn="Interaction Rules"
          description="围绕标签解释、审核动作、批量操作和危险操作确认建立统一交互规则。"
        />
        <RuleChecklist items={recipe.interactionRules} />
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="表格设计规则"
          titleEn="Table Rules"
          description="表格是该页面的核心操作面，必须保持信息密度和操作位置稳定。"
        />
        <RuleChecklist items={recipe.tableRules} />
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="AI 生成规则"
          titleEn="Rules for Codex"
          description="以下规则直接约束 Codex 或其他 AI 生成类似后台页面时的行为。"
        />
        <RuleChecklist items={recipe.aiGenerationRules} />
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="Prompt 示例"
          titleEn="Prompt Example"
          description="可直接复制给 Codex，用于生成同类 AI 管理后台页面。"
        />
        <pre className="prompt-block">{recipe.prompt}</pre>
      </section>
    </div>
  );
}

function PermissionRecipePage({ recipe, onBack, onOpenDemo }) {
  return (
    <div className="recipe-page">
      <div className="demo-toolbar">
        <button className="ghost-button" type="button" onClick={onBack}>返回展示场</button>
        <button className="primary-button" type="button" onClick={onOpenDemo}>查看 Demo</button>
      </div>

      <section className="recipe-hero">
        <div>
          <TitlePair level="h2" title={recipe.title} titleEn={recipe.titleEn} />
          <p>{recipe.purpose}</p>
        </div>
        <div className="recipe-meta">
          <span>Recipe</span>
          <strong>RBAC</strong>
          <small>Role based access control</small>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="页面结构"
          titleEn="Page Structure"
          description="权限矩阵页面必须围绕角色、功能模块和权限动作三层关系组织。"
        />
        <div className="structure-flow">
          {recipe.structure.map((item, index) => (
            <div className="structure-node" key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="recipe-two-column">
        <section className="recipe-card">
          <SectionHeading title="使用组件" titleEn="Components" description="生成权限页面时优先复用这些组件。" />
          <div className="recipe-chip-grid">
            {recipe.components.map((component) => (
              <span className="tag" key={component}>{component}</span>
            ))}
          </div>
        </section>

        <section className="recipe-card">
          <SectionHeading title="矩阵维度" titleEn="Matrix Schema" description="第一版固定使用功能模块 x 权限动作。" />
          <div className="recipe-state-list">
            <div><strong>功能模块</strong><p>{permissionModules.join('、')}</p></div>
            <div><strong>权限动作</strong><p>{permissionActions.join('、')}</p></div>
          </div>
        </section>
      </div>

      <section className="recipe-card">
        <SectionHeading title="搭建规则" titleEn="Build Rules" description="这些规则直接约束权限管理类页面的生成方式。" />
        <RuleChecklist items={recipe.rules} />
      </section>

      <section className="recipe-card">
        <SectionHeading title="Prompt 示例" titleEn="Prompt Example" description="可直接复制给 Codex 生成同类权限矩阵页面。" />
        <pre className="prompt-block">{recipe.prompt}</pre>
      </section>
    </div>
  );
}

function RuleChecklist({ items }) {
  return (
    <div className="rule-checklist">
      {items.map((item, index) => (
        <div key={item}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}

function Templates({ onOpenAiTagDemo }) {
  return (
    <div className="templates-page">
      <section className="template-library-hero">
        <div>
          <TitlePair level="h2" title="页面模板库" titleEn="Page Templates" />
          <p>把常见 B 端页面抽象成结构稳定、组件明确、可被 AI 复用的模板。</p>
        </div>
        <div className="component-summary">
          <strong>{templates.length}</strong>
          <span>Reusable Templates</span>
        </div>
      </section>

      <SectionHeading
        title="模板清单"
        titleEn="Template Gallery"
        description="第一版覆盖列表管理、详情看板、权限矩阵和配置表单四类后台页面。"
      />

      <div className="template-grid">
        {templates.map((template) => (
          <article className="template-card" key={template.id}>
            <div className="template-card-header">
              <div>
                <h3>{template.name}</h3>
                <strong>{template.title}</strong>
              </div>
              {template.linkedDemo && <span>{template.linkedDemo}</span>}
            </div>

            <p>{template.description}</p>

            <div className={`template-structure template-${template.id}`}>
              {template.structure.map((item, index) => (
                <div key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>

            <div className="template-info-grid">
              <div>
                <span>适用场景</span>
                <div className="template-tag-row">
                  {template.scenarios.map((scenario) => (
                    <span className="tag" key={scenario}>{scenario}</span>
                  ))}
                </div>
              </div>
              <div>
                <span>使用组件</span>
                <div className="template-tag-row">
                  {template.components.map((component) => (
                    <span className="tag" key={component}>{component}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="template-demo-row">
              <span>关联 Demo</span>
              <strong>{template.linkedDemo}</strong>
            </div>

            <div className="template-prompt-block">
              <span>可复制生成 Prompt</span>
              <pre>{template.prompt}</pre>
            </div>

            {template.id === 'list-management' && (
              <div className="template-actions">
                <button className="primary-button" type="button" onClick={onOpenAiTagDemo}>
                  打开 AI 标签管理 Demo
                </button>
                <span>当前 Demo 使用该模板作为页面骨架</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function AIRules() {
  return (
    <div className="ai-rules-page">
      <section className="recipe-hero ai-rules-hero">
        <div>
          <span className="eyebrow">Codex Ready Rules</span>
          <TitlePair level="h2" title="给 AI 的页面生成规则" titleEn="AI Rules" />
          <p>
            这些规则用于约束后续 AI 生成的后台页面：先选择页面类型，再套用固定结构，最后复用 DemoKit 组件、Design Tokens 和 mockData。
          </p>
        </div>
        <div className="recipe-meta">
          <span>Rule Sets</span>
          <strong>08</strong>
          <small>Structure / Component / State / Feedback</small>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="页面结构规则"
          titleEn="Page Structure"
          description="AI 生成页面前必须先判断页面类型，并使用对应的模块顺序。"
        />
        <div className="ai-structure-grid">
          {aiRules.pageStructures.map((structure) => (
            <article className="ai-structure-card" key={structure.type}>
              <div className="ai-rule-card-title">
                <div>
                  <strong>{structure.type}</strong>
                  <span>{structure.name}</span>
                </div>
                {structure.optional.length > 0 && <small>Optional: {structure.optional.join(' / ')}</small>}
              </div>
              <p>{structure.description}</p>
              <div className="structure-flow compact">
                {[...structure.required, ...structure.optional].map((item, index) => (
                  <div className={structure.optional.includes(item) ? 'structure-node optional' : 'structure-node'} key={item}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="ai-rule-grid">
        <section className="recipe-card">
          <SectionHeading title="组件使用规则" titleEn="Component Rules" description="相同功能只能复用同一套组件，不允许临时另起样式。" />
          <RuleChecklist items={aiRules.componentRules} />
        </section>

        <section className="recipe-card">
          <SectionHeading title="表格规则" titleEn="Table Rules" description="DataTable 是列表管理页核心区域，必须配套筛选、状态和反馈。" />
          <RuleChecklist items={aiRules.tableRules} />
        </section>
      </div>

      <div className="ai-rule-grid">
        <section className="recipe-card">
          <SectionHeading title="表单规则" titleEn="Form Rules" description="配置页和弹窗表单必须有清晰分组、校验、保存区和提交反馈。" />
          <RuleChecklist items={aiRules.formRules} />
        </section>

        <section className="recipe-card">
          <SectionHeading title="状态规则" titleEn="Status System" description="所有业务状态必须归入统一语义类型，并使用 StatusTag 表达。" />
          <div className="ai-status-rule-list">
            {aiRules.statusRules.map((status) => (
              <div className="ai-status-rule" key={status.type}>
                <span className={`ai-rule-status-tag ${status.tone}`}>{status.type}</span>
                <p>{status.examples}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="recipe-card">
        <SectionHeading title="反馈状态规则" titleEn="Feedback States" description="每个核心页面必须显式设计 Loading、Empty、Error 三种状态。" />
        <div className="feedback-rule-grid">
          <div className="feedback-rule-card">
            <span>Required</span>
            <div className="recipe-chip-grid">
              {aiRules.feedbackRules.required.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div className="feedback-rule-card">
            <span>EmptyState 必须包含</span>
            <RuleChecklist items={aiRules.feedbackRules.emptyState} />
          </div>
          <div className="feedback-rule-card">
            <span>ErrorState 必须包含</span>
            <RuleChecklist items={aiRules.feedbackRules.errorState} />
          </div>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading title="禁止事项" titleEn="Do / Don't" description="这些规则用于阻止 AI 生成随机样式、低可用状态和一次性组件。" />
        <div className="do-dont-grid">
          <div className="do-dont-card do">
            <strong>Do</strong>
            <RuleChecklist items={aiRules.dos} />
          </div>
          <div className="do-dont-card dont">
            <strong>Don’t</strong>
            <RuleChecklist items={aiRules.donts} />
          </div>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading title="Prompt 模板" titleEn="Prompt Template" description="复制后替换页面类型和业务场景，用于生成新的 B 端后台页面。" />
        <pre className="prompt-block">{aiRules.prompt}</pre>
      </section>
    </div>
  );
}

function Starter() {
  const steps = [
    {
      title: '选择页面模板',
      titleEn: 'Step 1',
      description: '先确定页面类型，再决定组件组合方式。',
      items: ['List Management Page', 'Detail Dashboard Page', 'Permission Matrix Page', 'Config Form Page'],
    },
    {
      title: '填写业务场景',
      titleEn: 'Step 2',
      description: '把抽象模板落到具体后台业务对象。',
      items: ['AI 标签管理', '用户管理', '订单审核', '权限配置', '设备详情'],
    },
    {
      title: '选择组件',
      titleEn: 'Step 3',
      description: '从 DemoKit 组件包中选择已有模块。',
      items: ['PageHeader', 'MetricCard', 'FilterBar', 'DataTable', 'StatusTag', 'EmptyState'],
    },
    {
      title: '复制 Prompt 给 Codex',
      titleEn: 'Step 4',
      description: '把模板、场景、组件和 AI Rules 一起交给 AI Coding 工具。',
      items: ['声明页面类型', '声明业务场景', '要求复用组件', '要求使用 mockData'],
    },
    {
      title: '验收生成结果',
      titleEn: 'Step 5',
      description: '生成后检查结构、状态、样式和构建结果。',
      items: ['是否使用现有 Design Tokens', '是否使用现有组件', '是否符合 AI Rules', '是否包含 Loading、Empty、Error 状态', '是否通过 npm run build'],
    },
  ];

  const acceptance = ['页面结构正确', '组件使用正确', '状态完整', '视觉一致', '构建通过'];
  const prompt =
    '请基于 AI Ops DemoKit 生成一个【页面类型】。业务场景是【业务名称】。必须遵守 AI Rules，使用现有 Design Tokens 和组件系统，不允许重新定义样式。页面必须包含空状态、加载态和错误态。';

  return (
    <div className="starter-page">
      <section className="starter-hero">
        <div>
          <span className="eyebrow">AI Coding Workflow</span>
          <TitlePair level="h2" title="用 DemoKit 快速生成一个后台页面" titleEn="Starter" />
          <p>
            选择页面模板、填写业务场景、复制 Prompt 给 Codex，即可基于现有组件和规则生成新的 B 端页面。
          </p>
        </div>
        <div className="component-summary">
          <strong>05</strong>
          <span>Steps to Generate</span>
        </div>
      </section>

      <section className="recipe-card">
        <SectionHeading
          title="使用流程"
          titleEn="Workflow"
          description="按模板、场景、组件、Prompt 和验收五步推进，减少 AI 随机发挥。"
        />
        <div className="starter-step-grid">
          {steps.map((step, index) => (
            <article className="starter-step-card" key={step.title}>
              <div className="starter-step-index">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{step.titleEn}</small>
              </div>
              <strong>{step.title}</strong>
              <p>{step.description}</p>
              <div className="template-tag-row">
                {step.items.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="starter-two-column">
        <section className="recipe-card">
          <SectionHeading
            title="Prompt 生成器静态示例"
            titleEn="Prompt Template"
            description="复制后替换页面类型和业务名称，交给 Codex 生成页面。"
          />
          <pre className="prompt-block">{prompt}</pre>
        </section>

        <section className="recipe-card">
          <SectionHeading
            title="验收清单"
            titleEn="Acceptance Checklist"
            description="生成完成后按清单检查，最后运行构建命令。"
          />
          <div className="starter-checklist">
            {acceptance.map((item) => (
              <label key={item}>
                <input type="checkbox" readOnly />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeading({ title, titleEn, description }) {
  return (
    <div className="section-heading">
      <div>
        <TitlePair level="h3" title={title} titleEn={titleEn} />
      </div>
      <p>{description}</p>
    </div>
  );
}

function TitlePair({ level = 'h2', title, titleEn }) {
  const Heading = level;

  return (
    <div className="title-pair">
      <Heading>{title}</Heading>
      <span>{titleEn}</span>
    </div>
  );
}

function Panel({ title, kicker, children }) {
  return (
    <article className="panel">
      <div className="panel-heading">
        <h2>{title}</h2>
        <span>{kicker}</span>
      </div>
      {children}
    </article>
  );
}

export default App;
