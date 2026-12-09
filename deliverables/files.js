// 会话交付物的文件枚举与路径校验。宿主半和单测共用，不依赖 DSH。
import { accessSync, constants, readdirSync, realpathSync, statSync } from 'node:fs'
import { resolve, sep, extname, basename } from 'node:path'

const SKIP_DIRS = new Set(['node_modules', '.git', '.dsh', '.cache', '.pnpm-store'])
const TEXT_EXT = new Set(['.txt', '.md', '.markdown', '.json', '.csv', '.tsv', '.log', '.yml', '.yaml', '.xml', '.ini', '.toml', '.js', '.ts', '.py', '.sh', '.sql', '.svg'])
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp'])

/** 把相对路径解析到 root 内；绝对路径、`..` 逃逸和符号链接逃逸都拒绝。
 *  文件已删/权限收回按 not_found / permission_denied 抛出，HTTP 层据此回 404/403。 */
export function resolveInside(root, rel) {
  if (typeof rel !== 'string' || rel === '') throw new Error('path_required')
  if (rel.includes('\0')) throw new Error('path_invalid')
  const realRoot = realpathSync(root)
  const abs = resolve(realRoot, rel)
  if (abs !== realRoot && !abs.startsWith(realRoot + sep)) throw new Error('path_outside')
  let real
  try {
    real = realpathSync(abs)
  } catch (e) {
    const code = e && typeof e === 'object' ? e.code : ''
    if (code === 'ENOENT' || code === 'ENOTDIR') throw new Error('not_found')
    if (code === 'EACCES' || code === 'EPERM') throw new Error('permission_denied')
    throw new Error('path_invalid')
  }
  if (real !== realRoot && !real.startsWith(realRoot + sep)) throw new Error('path_outside')
  return real
}

/** 当前进程读不到（权限收回）就标 false，UI 据此显示失效态。 */
export function canRead(abs) {
  try { accessSync(abs, constants.R_OK); return true } catch { return false }
}

/** 列 root 下的普通文件；跳过点目录和依赖目录，超过上限就截断。 */
export function listFiles(root, opts = {}) {
  const maxFiles = opts.maxFiles ?? 200
  const maxDepth = opts.maxDepth ?? 4
  const realRoot = realpathSync(root)
  const files = []
  let truncated = false
  const walk = (dir, depth) => {
    if (truncated) return
    let entries
    try { entries = readdirSync(dir, { withFileTypes: true }) } catch { return }
    entries.sort((a, b) => a.name.localeCompare(b.name))
    for (const e of entries) {
      if (truncated) return
      if (e.name.startsWith('.')) continue
      const abs = resolve(dir, e.name)
      if (e.isDirectory()) {
        if (!SKIP_DIRS.has(e.name) && depth < maxDepth) walk(abs, depth + 1)
        continue
      }
      if (!e.isFile()) continue
      let st
      try { st = statSync(abs) } catch { continue }
      if (files.length >= maxFiles) { truncated = true; return }
      files.push({ path: abs.slice(realRoot.length + 1), size: st.size, mtime: st.mtime.toISOString(), readable: canRead(abs) })
    }
  }
  walk(realRoot, 0)
  files.sort((a, b) => b.mtime.localeCompare(a.mtime))
  return { files, truncated }
}

/** 预览类型：text 按文本读出，image 直接内联，其余只能下载。 */
export function kindOf(name) {
  const ext = extname(name).toLowerCase()
  if (IMAGE_EXT.has(ext)) return 'image'
  if (TEXT_EXT.has(ext)) return 'text'
  return 'binary'
}

/** 预览一律不给可执行/可渲染的 MIME，文本统一 text/plain，防 XSS。 */
export function previewMimeOf(name) {
  const ext = extname(name).toLowerCase()
  if (ext === '.png') return 'image/png'
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
  if (ext === '.gif') return 'image/gif'
  if (ext === '.webp') return 'image/webp'
  if (ext === '.bmp') return 'image/bmp'
  return 'text/plain; charset=utf-8'
}

export function baseNameOf(p) {
  return basename(p)
}
