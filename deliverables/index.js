// 宿主半：把当前成员工作区里的文件以只读 HTTP 暴露给子页。
// 路由挂在 DSH webServer 上，默认要求登录；网关只把已认证的 /aipaddle/* 转发进来。
// 身份来自 supervisor 每请求重写的身份文件，缺失/损坏一律 503，不退化匿名。
import { createReadStream, statSync } from 'node:fs'
import { listFiles, resolveInside, kindOf, previewMimeOf, baseNameOf, canRead } from './files.js'
import { readIdentity } from './identity.js'

const LIST_PATH = '/aipaddle/deliverables/list'
const FILE_PATH = '/aipaddle/deliverables/file'
const MAX_PREVIEW_BYTES = 20 * 1024 * 1024
const MAX_DOWNLOAD_BYTES = 100 * 1024 * 1024

export const inject = []

function sendJson(res, status, body, method) {
  const text = JSON.stringify(body)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(method === 'HEAD' ? undefined : text)
}

function sendError(res, status, error, method) {
  sendJson(res, status, { error }, method)
}

function attachmentName(name) {
  const safe = name.replace(/["\\\r\n]/g, '_')
  return `attachment; filename="${safe}"; filename*=UTF-8''${encodeURIComponent(name)}`
}

/** 文件系统错误 → 契约错误码：权限收回 403，被删 404，其余 500。 */
function fsErrorOf(e) {
  const code = e && typeof e === 'object' ? e.code : ''
  if (code === 'EACCES' || code === 'EPERM') return { status: 403, error: 'permission_denied' }
  if (code === 'ENOENT' || code === 'ENOTDIR') return { status: 404, error: 'not_found' }
  return { status: 500, error: 'file_failed' }
}

export function createRoutes(opts = {}) {
  const root = opts.root ?? process.cwd()
  const identityFile = opts.identityFile ?? process.env.AIPADDLE_IDENTITY_FILE

  const list = (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendError(res, 405, 'method_not_allowed', req.method)
    const me = readIdentity(identityFile)
    if (!me.ok) return sendError(res, 503, me.error, req.method)
    try {
      const { files, truncated } = listFiles(root)
      sendJson(res, 200, { root: baseNameOf(root), files, truncated }, req.method)
    } catch {
      sendError(res, 500, 'list_failed', req.method)
    }
  }

  const file = (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendError(res, 405, 'method_not_allowed', req.method)
    const me = readIdentity(identityFile)
    if (!me.ok) return sendError(res, 503, me.error, req.method)
    const url = new URL(req.url ?? FILE_PATH, 'http://deliverables.invalid')
    if (url.pathname !== FILE_PATH) return sendError(res, 404, 'not_found', req.method)
    let abs
    try {
      abs = resolveInside(root, url.searchParams.get('path') ?? '')
    } catch (e) {
      const code = e instanceof Error ? e.message : 'path_invalid'
      const status = code === 'path_outside' || code === 'permission_denied' ? 403 : code === 'not_found' ? 404 : 400
      return sendError(res, status, code, req.method)
    }
    let st
    try { st = statSync(abs) } catch (e) {
      const mapped = fsErrorOf(e)
      return sendError(res, mapped.status, mapped.error, req.method)
    }
    if (!st.isFile()) return sendError(res, 404, 'not_found', req.method)
    if (!canRead(abs)) return sendError(res, 403, 'permission_denied', req.method)
    const download = url.searchParams.get('download') === '1'
    if (!download && st.size > MAX_PREVIEW_BYTES) return sendError(res, 413, 'too_large', req.method)
    // 契约 §7：下载超 100MB 只截断（content-length 与实传同步），不返回 413。
    const sendSize = download ? Math.min(st.size, MAX_DOWNLOAD_BYTES) : st.size
    const kind = kindOf(abs)
    const headers = {
      'content-type': download ? 'application/octet-stream' : previewMimeOf(abs),
      'content-length': String(sendSize),
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
    }
    if (download || kind === 'binary') headers['content-disposition'] = attachmentName(baseNameOf(abs))
    res.writeHead(200, headers)
    if (req.method === 'HEAD') return res.end()
    const body = sendSize < st.size ? createReadStream(abs, { end: sendSize - 1 }) : createReadStream(abs)
    body.on('error', () => res.destroy()).pipe(res)
  }

  return { list, file }
}

export function apply(ctx) {
  const routes = createRoutes()
  ctx.inject(['webServer'], (c) => {
    c.effect(() => c.webServer.register({ kind: 'exact', path: LIST_PATH, handler: routes.list }), 'aipaddle-deliverables: list')
    c.effect(() => c.webServer.register({ kind: 'prefix', path: FILE_PATH, handler: routes.file }), 'aipaddle-deliverables: file')
  })
}
