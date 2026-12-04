window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/ui',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-ui'

    const zh = {
      'brand.suffix': '组织版',
      'rail.files': '文件', 'rail.browser': '浏览器', 'rail.terminal': '终端', 'rail.expand': '展开工作区',
      'hero.status': '组织模型已就绪',
      'hero.greeting.morning': '早上好', 'hero.greeting.noon': '中午好',
      'hero.greeting.afternoon': '下午好', 'hero.greeting.evening': '晚上好',
      'hero.question': '今天想推进哪件事？',
      'hero.sub': '把任务交给智能体：检索组织知识、编排工作流、按计划自动执行，结果写回右侧工作区。',
      'quick.kb.name': '知识库问答',
      'quick.kb.desc': '在组织知识库里找答案，回答附出处。',
      'quick.kb.meta': '示例：合同条款检索',
      'quick.kb.prompt': '在组织知识库里查一下：合同的付款条款是怎么约定的？请给出出处。',
      'quick.task.name': '自动化任务',
      'quick.task.desc': '按计划自动执行，完成后把结果写回会话。',
      'quick.task.meta': '示例：每天早上汇总运营数据',
      'quick.task.prompt': '帮我安排一个每日 08:00 执行的自动化任务：汇总昨天的运营数据并发到会话里。',
      'quick.flow.name': '工作流编排',
      'quick.flow.desc': '把长任务拆成步骤，每步可确认后再继续。',
      'quick.flow.meta': '示例：活动上线检查清单',
      'quick.flow.prompt': '把「活动上线」拆成一个可分步确认的工作流：素材、合规、投放、复盘。',
      'quick.tool.name': '技能与工具',
      'quick.tool.desc': '调用组织已发布的技能与 MCP 服务。',
      'quick.tool.meta': '示例：用技能做会议纪要',
      'quick.tool.prompt': '看看组织里有哪些可用技能，用「会议纪要」技能处理我接下来的会议记录。',
    }
    const en = {
      'brand.suffix': 'Org',
      'rail.files': 'Files', 'rail.browser': 'Browser', 'rail.terminal': 'Terminal', 'rail.expand': 'Expand workspace',
      'hero.status': 'Org model ready',
      'hero.greeting.morning': 'Good morning', 'hero.greeting.noon': 'Good afternoon',
      'hero.greeting.afternoon': 'Good afternoon', 'hero.greeting.evening': 'Good evening',
      'hero.question': 'What would you like to push forward today?',
      'hero.sub': 'Hand the task to an agent: search org knowledge, orchestrate workflows, run on schedule, and write results back to the workspace.',
      'quick.kb.name': 'Knowledge Q&A',
      'quick.kb.desc': 'Find answers in org documents, with sources.',
      'quick.kb.meta': 'Example: contract terms lookup',
      'quick.kb.prompt': 'Search org knowledge: what are the payment terms in the contract? Cite the source.',
      'quick.task.name': 'Automated task',
      'quick.task.desc': 'Run on schedule and write results back to the session.',
      'quick.task.meta': 'Example: daily ops digest at 8am',
      'quick.task.prompt': 'Schedule a daily 8am task: summarize yesterday’s ops data and post it to this session.',
      'quick.flow.name': 'Workflow',
      'quick.flow.desc': 'Split a long task into steps you confirm as it goes.',
      'quick.flow.meta': 'Example: launch checklist',
      'quick.flow.prompt': 'Turn “campaign launch” into a step-by-step workflow: assets, compliance, delivery, review.',
      'quick.tool.name': 'Skills & tools',
      'quick.tool.desc': 'Call published org skills and MCP services.',
      'quick.tool.meta': 'Example: meeting minutes skill',
      'quick.tool.prompt': 'List the skills available in this org and use the meeting-minutes skill on my next meeting notes.',
    }

    // 覆盖主题令牌：填充色 #0071df 保证白字 ≥4.5:1；#0091ff 只用于图标/描边，链接在深色下用 #56c2ff。
    // 选择器加 html 前缀提高优先级，避免与 design-platform.css 的加载顺序耦合。
    const STYLES = `html body {
  --apd-accent: #0071df;
  --apd-accent-text: #0071df;
  --dsw-alias-brand-primary: #0071df;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #0071df;
  --dsw-alias-button-primary-fill: #0071df;
  --dsw-alias-button-primary-hover: #005fb8;
  --dsw-alias-link: #0071df;
}
html body[data-ds-dark-theme] {
  --apd-accent: #0091ff;
  --apd-accent-text: #56c2ff;
  --dsw-alias-brand-primary: #0071df;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #0091ff;
  --dsw-alias-button-primary-fill: #0071df;
  --dsw-alias-button-primary-hover: #0061c2;
  --dsw-alias-label-primary-foreground: #fff;
  --dsw-alias-link: #56c2ff;
}
.apd-brand-mark {
  display: inline-flex; align-items: center; justify-content: center;
  box-sizing: border-box; background: var(--apd-accent);
  box-shadow: 0 2px 8px rgba(0, 145, 255, 0.28);
  flex: none;
}
.apd-brand-name { display: inline-flex; align-items: baseline; gap: 6px; white-space: nowrap; font-weight: 600; letter-spacing: 0.01em; }
.apd-brand-name em { font-style: normal; font-size: 10.5px; font-weight: 500; color: var(--apd-accent-text); }
.apd-rail-btn {
  width: 30px; height: 30px; padding: 0; border: 0; border-radius: 8px;
  display: grid; place-items: center; flex: none;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
}
.apd-rail-btn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.apd-rail-btn:focus-visible { outline: 2px solid var(--apd-accent); outline-offset: 1px; }
.apd-rail-expand { margin-top: auto; border: 0.5px solid var(--dsw-alias-border-l3); }

/* 欢迎页 hero：状态胶囊、渐变标题、副标题 */
.apd-hero { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 0 4px; text-align: center; }
.apd-hero-status {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 5px 12px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.22));
  background: var(--dsw-alias-bg-secondary, rgba(255, 255, 255, 0.04));
  font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.apd-hero-dot { width: 6px; height: 6px; border-radius: 50%; background: #3ddba0; box-shadow: 0 0 8px #3ddba0; flex: none; }
.apd-hero-sep { color: var(--dsw-alias-label-tertiary, rgba(127, 127, 127, 0.6)); }
.apd-hero-model { font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, monospace); font-size: 11.5px; }
.apd-hero-title {
  margin: 0; font-size: clamp(30px, 3.3vw, 42px); font-weight: 300;
  line-height: 1.22; letter-spacing: -0.025em; text-wrap: balance;
  color: var(--dsw-alias-label-primary);
}
.apd-hero-grad {
  background: linear-gradient(100deg, #0091ff 10%, #56c2ff 85%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  font-weight: 400;
}
html body:not([data-ds-dark-theme]) .apd-hero-grad { background: linear-gradient(100deg, #0071df 10%, #37a3f0 85%); -webkit-background-clip: text; background-clip: text; }
.apd-hero-sub { margin: 0; max-width: 52ch; font-size: 13.5px; line-height: 1.7; color: var(--dsw-alias-label-secondary); }

/* 快捷卡片：输入卡上方，与输入卡同宽 */
.apd-quick { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-inline: var(--dsh-composer-side-clearance, 0px); }
.apd-quick-card {
  display: flex; flex-direction: column; gap: 7px; padding: 14px;
  border-radius: 14px; border: 1px solid var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.2));
  background: linear-gradient(180deg, var(--dsw-alias-bg-secondary, rgba(255, 255, 255, 0.05)), transparent 140%);
  color: inherit; font: inherit; text-align: left; cursor: pointer;
  transition: border-color 0.18s ease, transform 0.18s ease, background 0.18s ease;
}
.apd-quick-card:hover { border-color: rgba(0, 145, 255, 0.45); transform: translateY(-1px); }
.apd-quick-head { display: flex; align-items: center; gap: 9px; }
.apd-quick-icon {
  width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; flex: none;
  background: rgba(0, 145, 255, 0.14); color: #0091ff; border: 1px solid rgba(0, 145, 255, 0.28);
}
.apd-quick-name { font-size: 13px; font-weight: 500; }
.apd-quick-desc { font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.apd-quick-meta { display: flex; align-items: center; gap: 6px; margin-top: 2px; font-size: 11px; color: var(--dsw-alias-label-tertiary, rgba(127, 127, 127, 0.8)); }
.apd-quick-meta::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: #3ddba0; flex: none; }
@media (max-width: 720px) { .apd-quick { grid-template-columns: 1fr; } }

/* 输入卡：玻璃拟态 + focus 光环；发送键渐变 */
html body [data-composer-card] {
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.22));
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02));
  backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}
html body:not([data-ds-dark-theme]) [data-composer-card] {
  border-color: rgba(20, 30, 50, 0.12);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.74));
}
html body [data-composer-card]:focus-within {
  border-color: rgba(0, 145, 255, 0.52);
  box-shadow: 0 0 0 3px rgba(0, 145, 255, 0.14), 0 18px 44px rgba(0, 0, 0, 0.24);
}
html body [data-composer-card] button[class*="_primary"]:not([disabled]) {
  background: linear-gradient(135deg, #0071df, #37a3f0);
  color: #fff; box-shadow: 0 6px 18px rgba(0, 113, 223, 0.35);
}
html body[data-ds-dark-theme] [data-composer-card] button[class*="_primary"]:not([disabled]) {
  background: linear-gradient(135deg, #0091ff, #56c2ff);
  color: #fff; box-shadow: 0 6px 18px rgba(0, 145, 255, 0.35);
}`

    const svg = (paths, size = 14) => h('svg', {
      width: size, height: size, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
    }, paths.map(d => h('path', { key: d, d })))

    const ICON = {
      files: svg(['M2.5 4.6A1.6 1.6 0 0 1 4.1 3h2.4l1.4 1.6h4a1.6 1.6 0 0 1 1.6 1.6v6.2a1.6 1.6 0 0 1-1.6 1.6H4.1a1.6 1.6 0 0 1-1.6-1.6z']),
      browser: svg(['M8 2.4a5.6 5.6 0 1 0 0 11.2A5.6 5.6 0 0 0 8 2.4z', 'M2.4 8h11.2', 'M8 2.4c1.6 1.6 2.4 3.4 2.4 5.6S9.6 12 8 13.6C6.4 12 5.6 10.2 5.6 8S6.4 4 8 2.4z']),
      terminal: svg(['M4 5.4 6.6 8 4 10.6', 'M8 10.8h4']),
      expand: svg(['M6.5 4.5 10 8l-3.5 3.5']),
    }

    function ZapBrand({ size = 24 }) {
      return h('span', {
        className: 'apd-brand-mark',
        style: { width: size, height: size, borderRadius: Math.round(size * 0.29) },
      }, h('svg', { width: Math.round(size * 0.585), height: Math.round(size * 0.585), viewBox: '0 0 24 24', 'aria-hidden': true },
        h('path', { d: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z', fill: '#fff' })))
    }

    function BrandName({ t }) {
      return h('span', { className: 'apd-brand-name' }, 'AIPaddle DSH', h('em', null, t('brand.suffix')))
    }

    function RailButton({ t, open, kind, icon, label }) {
      const text = t(label)
      return h('button', {
        type: 'button', className: 'apd-rail-btn', title: text, 'aria-label': text,
        'data-rail-kind': kind, onClick: open,
      }, icon)
    }

    function RailExpand({ t, expand }) {
      const text = t('rail.expand')
      return h('button', {
        type: 'button', className: 'apd-rail-btn apd-rail-expand', title: text, 'aria-label': text,
        'data-rail-expand': '', onClick: expand,
      }, ICON.expand)
    }

    // 组织身份只取一次，hero 与后续组件共用。
    let mePromise
    function loadMe() {
      mePromise ??= fetch('/aipaddle/org/me', { cache: 'no-store' })
        .then(r => (r.ok ? r.json() : null)).catch(() => null)
      return mePromise
    }

    function useMe() {
      const [me, setMe] = React.useState(null)
      React.useEffect(() => {
        let live = true
        loadMe().then(value => { if (live && value) setMe(value) })
        return () => { live = false }
      }, [])
      return me
    }

    // 当前组织模型名由输入卡的模型选择器投影，避免再开一套鉴权接口。
    function useModelName() {
      const [name, setName] = React.useState('')
      React.useEffect(() => {
        let tries = 0
        const read = () => {
          const label = document.querySelector('button[aria-label^="选择模型"]')?.getAttribute('aria-label') ?? ''
          const match = /（([^）]+)）/.exec(label)
          if (match) setName(match[1])
          return match !== null
        }
        if (read()) return undefined
        const timer = setInterval(() => {
          tries += 1
          if (read() || tries > 20) clearInterval(timer)
        }, 250)
        return () => clearInterval(timer)
      }, [])
      return name
    }

    function greetingKey() {
      const hour = new Date().getHours()
      if (hour < 5) return 'hero.greeting.evening'
      if (hour < 11) return 'hero.greeting.morning'
      if (hour < 13) return 'hero.greeting.noon'
      if (hour < 18) return 'hero.greeting.afternoon'
      return 'hero.greeting.evening'
    }

    function HeroTitle({ t }) {
      const me = useMe()
      const model = useModelName()
      return h('div', { className: 'apd-hero', 'data-testid': 'aipaddle-hero' },
        h('div', { className: 'apd-hero-status', 'data-testid': 'hero-status' },
          h('span', { className: 'apd-hero-dot' }),
          t('hero.status'),
          model ? h('span', { className: 'apd-hero-sep' }, '·') : null,
          model ? h('span', { className: 'apd-hero-model', 'data-testid': 'hero-model' }, model) : null),
        h('h1', { className: 'apd-hero-title', 'data-testid': 'hero-title' },
          h('span', null, t(greetingKey()) + (me?.name ? `，${me.name}` : '')),
          h('br'),
          h('span', { className: 'apd-hero-grad', 'data-testid': 'hero-grad' }, t('hero.question'))),
        h('p', { className: 'apd-hero-sub', 'data-testid': 'hero-sub' }, t('hero.sub')))
    }

    const QUICK = [
      { id: 'kb', title: 'quick.kb.name', desc: 'quick.kb.desc', meta: 'quick.kb.meta', prompt: 'quick.kb.prompt',
        icon: svg(['M3.5 3.2h6a1.7 1.7 0 0 1 1.7 1.7v8H5.2a1.7 1.7 0 0 1-1.7-1.7z', 'M11.2 5.4h1.3v7.5H5.2'], 15) },
      { id: 'task', title: 'quick.task.name', desc: 'quick.task.desc', meta: 'quick.task.meta', prompt: 'quick.task.prompt',
        icon: svg(['M8 2.6a5.4 5.4 0 1 0 0 10.8A5.4 5.4 0 0 0 8 2.6z', 'M8 4.8V8l2.2 1.4'], 15) },
      { id: 'flow', title: 'quick.flow.name', desc: 'quick.flow.desc', meta: 'quick.flow.meta', prompt: 'quick.flow.prompt',
        icon: svg(['M2.3 2.3h4.4v4.4H2.3z', 'M9.3 9.3h4.4v4.4H9.3z', 'M6.7 4.5h2.6v4.8'], 15) },
      { id: 'tool', title: 'quick.tool.name', desc: 'quick.tool.desc', meta: 'quick.tool.meta', prompt: 'quick.tool.prompt',
        icon: svg(['M8 2.6v2M8 11.4v2M2.6 8h2M11.4 8h2', 'M8 5.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z'], 15) },
    ]

    function QuickCards({ t, useSession, inputActions }) {
      const blank = useSession(value => Boolean(value.blank) && !value.running)
      if (!blank) return null
      const fill = (prompt) => {
        inputActions.setDraft(prompt)
        requestAnimationFrame(() => { document.querySelector('[data-composer-input]')?.focus() })
      }
      return h('div', { className: 'apd-quick', 'data-testid': 'aipaddle-quick' },
        QUICK.map(card => h('button', {
          key: card.id, type: 'button', className: 'apd-quick-card', 'data-testid': `quick-${card.id}`,
          onClick: () => fill(t(card.prompt)),
        },
        h('div', { className: 'apd-quick-head' },
          h('span', { className: 'apd-quick-icon' }, card.icon),
          h('span', { className: 'apd-quick-name' }, t(card.title))),
        h('span', { className: 'apd-quick-desc' }, t(card.desc)),
        h('span', { className: 'apd-quick-meta' }, t(card.meta)))))
    }

    const RAIL = [
      { id: 'files', kind: 'files', icon: ICON.files, label: 'rail.files', order: 10 },
      { id: 'browser', kind: 'browser', icon: ICON.browser, label: 'rail.browser', order: 20 },
      { id: 'terminal', kind: 'terminal', icon: ICON.terminal, label: 'rail.terminal', order: 30 },
    ]

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'aipaddle-ui: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.aipaddleUi = ''
          style.textContent = STYLES
          document.head.append(style)
          return () => { style.remove() }
        }, 'aipaddle-ui: theme tokens')

        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark', id: 'aipaddle-ui-brand-mark', locale: NS, inject: () => ({ t }), priority: -1,
        }, ZapBrand))
        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name', id: 'aipaddle-ui-brand-name', locale: NS, inject: () => ({ t }), priority: -1,
        }, BrandName))

        // 欢迎页：标题块接管默认标语；品牌标记让位给状态胶囊与标题。
        ctx.slots.inject('conversation.hero.title', () => ctx.slots.register({
          name: 'conversation.hero.title', id: 'aipaddle-ui-hero-title', locale: NS, inject: () => ({ t }), priority: -1,
        }, HeroTitle))
        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark', id: 'aipaddle-ui-hero-mark', priority: -1,
        }, () => null))
        // 快捷卡片只在空白会话出现；点卡片把示例任务填进输入卡。
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock', id: 'aipaddle-ui-quick', order: -100, locale: NS, inject: () => ({ t }),
        }, QuickCards))

        // 收纳栏按钮都指向当前在屏会话：没有会话时右栏本身也不存在，点击直接忽略。
        ctx.inject(['sidebarRight'], (scope) => {
          for (const item of RAIL) {
            scope.slots.inject('rightbar.rail', () => scope.slots.register({
              name: 'rightbar.rail', id: `aipaddle-ui-rail-${item.id}`, order: item.order, locale: NS,
              inject: () => ({
                t, kind: item.kind, icon: item.icon, label: item.label,
                open: () => {
                  if (scope.sidebarRight.mounted.getSnapshot() === undefined) return
                  scope.sidebarRight.openTab(item.kind)
                },
              }),
            }, RailButton))
          }
          scope.slots.inject('rightbar.rail', () => scope.slots.register({
            name: 'rightbar.rail', id: 'aipaddle-ui-rail-expand', order: 1000, locale: NS,
            inject: () => ({
              t,
              expand: () => {
                if (scope.sidebarRight.mounted.getSnapshot() === undefined) return
                scope.sidebarRight.toggleExpanded()
              },
            }),
          }, RailExpand))
        })
      },
    }
  },
})
