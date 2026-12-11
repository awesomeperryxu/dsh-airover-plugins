// 纯逻辑（无宿主依赖）：适配器校验与注册表。拆出来是为了能被单测直接 import，
// 而 index.js 依赖 @deepseek-ai/dsh-tools，只在租户镜像里可解析。
export const ADAPTER_VERSION = 1
export const CAPABILITIES = ['org', 'person', 'message', 'calendar', 'meeting', 'mail', 'drive', 'approval', 'sheet', 'sso']

const ADAPTER_ID = /^[a-z][a-z0-9-]{1,31}$/

/** 返回错误文案；合法返回 null。厂商包写错接口时在装载期就炸，而不是等第一次调用。 */
export function validateAdapter(a) {
  if (!a || typeof a !== 'object') return 'IM 适配器必须是对象'
  if (!ADAPTER_ID.test(a.id ?? '')) return 'IM 适配器 id 须为 2–32 位小写字母、数字或连字符'
  if (typeof a.name !== 'string' || !a.name.trim()) return 'IM 适配器缺少 name'
  if (!a.caps || typeof a.caps !== 'object') return 'IM 适配器缺少 caps'
  if (a.actions !== undefined && (typeof a.actions !== 'object' || a.actions === null)) return 'IM 适配器 actions 必须是对象'
  return null
}

export function createRegistry() {
  const adapters = new Map()
  return {
    version: ADAPTER_VERSION,
    register(adapter) {
      const error = validateAdapter(adapter)
      if (error) throw new Error(error)
      adapters.set(adapter.id, adapter)
      return () => {
        if (adapters.get(adapter.id) === adapter) adapters.delete(adapter.id)
      }
    },
    list() {
      return [...adapters.values()].map(a => ({ id: a.id, name: a.name, caps: { ...a.caps } }))
    },
    get(id) {
      return adapters.get(id) ?? null
    },
    /** action 未实现时给可读错误：这是「通道没开通」，不是程序坏了。 */
    async dispatch(activeId, action, params = {}) {
      const adapter = activeId ? adapters.get(activeId) : null
      if (!adapter) throw new Error('还没有启用任何 IM 通道（组织管理员可在「IM 通道」面板启用）')
      const fn = adapter.actions?.[action]
      if (typeof fn !== 'function') throw new Error(`通道「${adapter.name}」尚未开通此能力`)
      return fn(params)
    },
  }
}
