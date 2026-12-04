window.__ModuleLoader__.load({
  id: '@aipaddle-dsh/ui',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'aipaddle-ui'

    const zh = {
      'brand.suffix': '组织版',
      'rail.files': '文件', 'rail.browser': '浏览器', 'rail.terminal': '终端', 'rail.expand': '展开工作区',
    }
    const en = {
      'brand.suffix': 'Org',
      'rail.files': 'Files', 'rail.browser': 'Browser', 'rail.terminal': 'Terminal', 'rail.expand': 'Expand workspace',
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
.apd-rail-expand { margin-top: auto; border: 0.5px solid var(--dsw-alias-border-l3); }`

    const svg = (paths) => h('svg', {
      width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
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
