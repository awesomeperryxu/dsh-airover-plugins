// 宿主半：身份文件由 supervisor 维护（root 所有，本进程只读），进程与成员一一绑定，所以这里不再验签。
import { readFileSync } from 'node:fs'

export const inject = ['webServer', 'workspaceRegistry']

const ME_PATH = '/aipaddle/org/me'

function readIdentity() {
  try {
    const id = JSON.parse(readFileSync(process.env.AIPADDLE_IDENTITY_FILE ?? '', 'utf8'))
    return { userId: id.userId, name: id.name, role: id.role, tenantId: id.tenantId, tenantName: id.tenantName }
  } catch {
    return null
  }
}

// supervisor 把进程 cwd 设为成员自己的 workspace；首次进入即可直接对话，不必先选目录。
async function ensureDefaultWorkspace(ctx) {
  if (ctx.workspaceRegistry.list().length > 0) return
  await ctx.workspaceRegistry.create(process.cwd(), '我的工作区')
}

export function apply(ctx) {
  ensureDefaultWorkspace(ctx).catch(e => ctx.logger?.warn?.('aipaddle-org: 默认工作区创建失败', e))
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ME_PATH,
    handler: (req, res) => {
      const me = readIdentity()
      res.writeHead(me ? 200 : 503, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
      res.end(JSON.stringify(me ?? { error: 'identity_unavailable' }))
    },
  }), 'aipaddle-org: identity route')
}
