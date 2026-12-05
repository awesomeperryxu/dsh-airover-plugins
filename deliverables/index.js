// 宿主半：把当前成员工作区里的文件以只读 HTTP 暴露给子页。
// 路由挂在 DSH webServer 上，默认要求登录；网关只把已认证的 /aipaddle/* 转发进来。
import { createReadStream, statSync } from 'node:fs'
import { listFiles, resolveInside, kindOf, previewMimeOf, baseNameOf } from './files.js'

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

export function apply(ctx) {
  const root = process.cwd()
  ctx.inject(['webServer'], (c) => {
    c.effect(() => c.webServer.register({
      kind: 'exact',
      path: LIST_PATH,
      handler: (req, res) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return sendError(res, 405, 'method_not_allowed', req.method)
        try {
          const { files, truncated } = listFiles(root)
          sendJson(res, 200, { root: baseNameOf(root), files, truncated }, req.method)
        } catch (e) {
          sendError(res, 500, 'list_failed', req.method)
        }
      },
    }), 'aipaddle-deliverables: list')

    c.effect(() => c.webServer.register({
      kind: 'prefix',
      path: FILE_PATH,
      handler: (req, res) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return sendError(res, 405, 'method_not_allowed', req.method)
        const url = new URL(req.url ?? FILE_PATH, 'http://deliverables.invalid')
        if (url.pathname !== FILE_PATH) return sendError(res, 404, 'not_found', req.method)
        let abs
        try {
          abs = resolveInside(root, url.searchParams.get('path') ?? '')
        } catch (e) {
          const code = e instanceof Error ? e.message : 'path_invalid'
          return sendError(res, code === 'path_outside' ? 403 : 400, code, req.method)
        }
        let st
        try { st = statSync(abs) } catch { return sendError(res, 404, 'not_found', req.method) }
        if (!st.isFile()) return sendError(res, 404, 'not_found', req.method)
        const download = url.searchParams.get('download') === '1'
        if (st.size > (download ? MAX_DOWNLOAD_BYTES : MAX_PREVIEW_BYTES)) {
          if (!download) return sendError(res, 413, 'too_large', req.method)
        }
        const kind = kindOf(abs)
        const headers = {
          'content-type': download ? 'application/octet-stream' : previewMimeOf(abs),
          'content-length': String(st.size),
          'cache-control': 'private, no-store',
          'x-content-type-options': 'nosniff',
        }
        if (download || kind === 'binary') headers['content-disposition'] = attachmentName(baseNameOf(abs))
        res.writeHead(200, headers)
        if (req.method === 'HEAD') return res.end()
        createReadStream(abs).on('error', () => res.destroy()).pipe(res)
      },
    }), 'aipaddle-deliverables: file')
  })
}
