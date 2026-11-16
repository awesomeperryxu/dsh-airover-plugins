// 宿主半：身份由 supervisor 在拉起本进程时写入环境变量，进程与成员一一绑定，所以这里不再验签。
export const inject = ['webServer']

const ME_PATH = '/aipaddle/org/me'

function readIdentity() {
  try {
    const id = JSON.parse(process.env.AIPADDLE_IDENTITY_JSON ?? '')
    return { userId: id.userId, name: id.name, role: id.role, tenantId: id.tenantId, tenantName: id.tenantName }
  } catch {
    return null
  }
}

export function apply(ctx) {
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
