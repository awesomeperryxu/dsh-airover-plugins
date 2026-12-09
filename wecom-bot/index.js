// 成员容器半：把网关送来的一条已归一化外部消息，送进本成员自己的 DSH 会话。
// 这里不连企微、不拿凭据：入站、验签、去重、投递全在网关，容器只认契约 v1 的 webServer 路由。
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

export const inject = []

const TURN_PATH = '/aipaddle/wecom-bot/turn'
const MAX_IMAGES = 4
// 网关已把每张图压到 2MB 原图（约 2.7MB base64）；这里按单图 base64 上限 4MB × 4 张再留余量，
// 否则四张图合法入站会在读请求体时被误判过大。
const MAX_BODY_BYTES = 4 * 4 * 1024 * 1024 + 1024 * 1024
const MAX_TEXT = 16_000
const IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
const DELTA_BATCH = 32
const DEFAULT_WAIT_MS = 60_000
const MAX_WAIT_MS = 295_000

class TurnFailure extends Error {
  constructor(code, status, message = code) {
    super(message)
    this.name = 'TurnFailure'
    this.code = code
    this.status = status
  }
}

function readIdentity() {
  try {
    const id = JSON.parse(readFileSync(process.env.AIPADDLE_IDENTITY_FILE ?? '', 'utf8'))
    return id && id.tenantId && id.userId ? id : null
  } catch {
    return null
  }
}

/**
 * 会话 id 由租户+成员+会话键唯一决定：同一容器里多人共用一个 DSH 进程时，
 * 也不会因为复用同一个默认会话而互相看到彼此上下文。
 */
export function sessionIdFor(identity, chatKey) {
  const digest = createHash('sha256')
    .update(`wecom\n${identity.tenantId}\n${identity.userId}\n${chatKey}`)
    .digest('hex')
    .slice(0, 32)
  return `wecom-${digest}`
}

export function validateTurnRequest(input) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return { ok: false, error: '请求体须为 JSON 对象' }
  const turnId = typeof input.turnId === 'string' ? input.turnId.trim() : ''
  if (!turnId || turnId.length > 128) return { ok: false, error: 'turnId 无效' }
  const chatKey = typeof input.chatKey === 'string' ? input.chatKey.trim() : ''
  if (!chatKey || chatKey.length > 256) return { ok: false, error: 'chatKey 无效' }
  const text = typeof input.text === 'string' ? input.text : ''
  if (text.length > MAX_TEXT) return { ok: false, error: '消息过长' }
  const rawImages = Array.isArray(input.images) ? input.images : []
  if (rawImages.length > MAX_IMAGES) return { ok: false, error: '一次最多 4 张图片' }
  const images = []
  for (const raw of rawImages) {
    if (typeof raw !== 'object' || raw === null) return { ok: false, error: '图片格式无效' }
    const mediaType = typeof raw.mediaType === 'string' ? raw.mediaType : ''
    const data = typeof raw.data === 'string' ? raw.data : ''
    if (!IMAGE_TYPES.has(mediaType)) return { ok: false, error: '只支持 png/jpeg/webp/gif 图片' }
    if (!data || data.length > 4 * 1024 * 1024) return { ok: false, error: '图片数据无效或过大' }
    images.push({ mediaType, data, ...(typeof raw.name === 'string' && raw.name ? { name: raw.name.slice(0, 200) } : {}) })
  }
  if (!text.trim() && images.length === 0) return { ok: false, error: '消息不能为空' }
  const afterSeq = typeof input.afterSeq === 'number' ? input.afterSeq : undefined
  if (afterSeq !== undefined && (!Number.isSafeInteger(afterSeq) || afterSeq < -1)) return { ok: false, error: 'afterSeq 无效' }
  const waitMs = typeof input.waitMs === 'number' ? input.waitMs : undefined
  if (waitMs !== undefined && (!Number.isFinite(waitMs) || waitMs < 1000 || waitMs > 300_000)) return { ok: false, error: 'waitMs 无效' }
  if (input.reset === true) return { ok: false, error: 'reset 由网关开新会话处理，容器不重置' }
  return { ok: true, value: { turnId, chatKey, text, images, afterSeq, waitMs: Math.min(waitMs ?? DEFAULT_WAIT_MS, MAX_WAIT_MS) } }
}

/** 一条 assistant/message 里的可见正文；reasoning 与工具块不进聊天。 */
export function textOfEntry(entry) {
  const data = entry && entry.type === 'event' ? entry.event?.data : undefined
  const message = data?.message
  if (!message || message.role !== 'assistant' || !Array.isArray(message.content)) return ''
  return message.content
    .filter(block => block && block.type === 'text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('')
}

/**
 * 取本轮最新一条有正文的助手消息。
 * DSH 的 assistantOutput 按「新→旧」返回（history/controller.ts 从 throughSeq 倒序取），
 * 所以数组开头才是最终回答；往后找会拿到工具调用前的垫词。
 */
export function textFromWait(value) {
  const records = Array.isArray(value?.output?.records) ? value.output.records : []
  for (const record of records) {
    if (record?.type !== 'event' || record.event?.type !== 'assistant/message') continue
    const t = textOfEntry(record)
    if (t.trim()) return t
  }
  return ''
}

function remoteCodeOf(error) {
  const code = error?.code
  return typeof code === 'string' ? code : ''
}

function mapError(error) {
  if (error instanceof TurnFailure) return error
  switch (remoteCodeOf(error)) {
    case 'session/agent-busy': return new TurnFailure('session_busy', 409, error.message)
    case 'session/attachment-invalid': return new TurnFailure('attachment_invalid', 400, error.message)
    case 'session/not-found': return new TurnFailure('session_not_found', 404, error.message)
    case 'session/conflict':
    case 'agent-preset/conflict': return new TurnFailure('session_conflict', 409, error.message)
    default: return new TurnFailure('turn_failed', 502, error?.message ?? String(error))
  }
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new TurnFailure('too_large', 413, '请求体过大')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

function sendJson(res, status, body) {
  if (res.headersSent) return
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(JSON.stringify(body))
}

/** 可直接单测的处理器；apply() 只负责把它挂到 webServer 上。 */
export function createTurnHandler(ctx, options = {}) {
  const log = options.log ?? ((line, fields) => console.log(line, fields ? JSON.stringify(fields) : ''))

  return async function turnHandler(req, res) {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' })
    const identity = readIdentity()
    if (!identity) return sendJson(res, 503, { error: 'identity_unavailable' })

    let payload
    try {
      const parsed = validateTurnRequest(JSON.parse(await readBody(req)))
      if (!parsed.ok) throw new TurnFailure('bad_request', 400, parsed.error)
      payload = parsed.value
    } catch (error) {
      const failure = mapError(error)
      return sendJson(res, failure.status, { error: failure.code })
    }

    const sessionId = sessionIdFor(identity, payload.chatKey)
    const controller = new AbortController()
    res.on('close', () => controller.abort())
    let streaming = false
    let deltaBuffer = ''

    const write = (frame) => {
      if (res.writableEnded) return
      res.write(`${JSON.stringify(frame)}\n`)
    }
    const flushDelta = () => {
      if (!streaming || !deltaBuffer) return
      write({ type: 'delta', text: deltaBuffer })
      deltaBuffer = ''
    }
    const onDelta = (text) => {
      deltaBuffer += text
      if (deltaBuffer.length >= DELTA_BATCH) flushDelta()
    }

    try {
      // 只有会话不存在时才创建。对已开过一轮的会话再调 create，DSH 的 claim() 会另铸一个新 id
      // （原 id 保持不变），每轮都会在成员工作区里多出一个空会话；prompt 本身会恢复冷会话。
      let before
      try {
        before = await ctx.sessionController.state({ sessionId }, controller.signal)
      } catch (error) {
        if (remoteCodeOf(error) !== 'session/not-found') throw error
        const created = await ctx.sessionController.create({ sessionId })
        if (created?.sessionId !== sessionId) throw new TurnFailure('session_conflict', 409, '会话 id 在创建时被改写')
        before = await ctx.sessionController.state({ sessionId }, controller.signal)
      }
      // 已存游标领先于调用方给的 afterSeq 时以已存为准：否则每轮会把上几轮的助手回复再读一遍。
      let cursor = Math.max(payload.afterSeq ?? -1, before?.cursor ?? -1)

      // 只取实时助手流做增量；历史窗口压到 1 条，避免每轮把整段历史读一遍。
      const frames = ctx.sessionController.follow({
        address: { kind: 'session', sessionId },
        assistantStream: true,
        maxMessages: 1,
      }, controller.signal)
      const follower = (async () => {
        try {
          for await (const frame of frames) {
            const chunk = frame?.type === 'assistant-stream' && frame.frame?.type === 'chunk' ? frame.frame.chunk : undefined
            if (chunk && chunk.type === 'text-delta' && typeof chunk.text === 'string') onDelta(chunk.text)
          }
        } catch (error) {
          if (!controller.signal.aborted) log('wecom-bot.follow.failed', { sessionId, error: String(error).slice(0, 160) })
        }
      })()

      const content = []
      if (payload.text.trim()) content.push({ type: 'text', text: payload.text })
      for (const image of payload.images) content.push({ type: 'image', ...image })
      await ctx.sessionController.prompt({
        requestId: payload.turnId, sessionId, mode: 'queue', content,
      }, controller.signal)

      res.writeHead(200, {
        'content-type': 'application/x-ndjson; charset=utf-8',
        'cache-control': 'no-store',
        'x-accel-buffering': 'no',
      })
      streaming = true
      write({ type: 'accepted', sessionId })
      flushDelta()

      const deadline = Date.now() + payload.waitMs
      let status = 'timeout'
      let text = ''
      for (;;) {
        const remaining = deadline - Date.now()
        if (remaining <= 0) break
        const waited = await ctx.sessionController.wait({
          sessionId, timeoutMs: Math.max(remaining, 1000), afterSeq: cursor, maxMessages: 8,
        }, controller.signal)
        const t = textFromWait(waited)
        if (t.trim()) text = t
        cursor = waited.state?.cursor ?? cursor
        if (waited.reason !== 'timeout') { status = waited.reason; break }
      }

      flushDelta()
      write({ type: 'done', sessionId, status, text, cursor, truncated: false })
      res.end()
      controller.abort()
      await follower
    } catch (error) {
      const failure = mapError(error)
      log('wecom-bot.turn.failed', { sessionId, code: failure.code, error: String(error?.message ?? error).slice(0, 160) })
      if (!streaming) return sendJson(res, failure.status, { error: failure.code })
      flushDelta()
      write({ type: 'done', sessionId, status: 'timeout', text: '', cursor: -1, truncated: false })
      res.end()
      controller.abort()
    }
  }
}

export function apply(ctx) {
  ctx.inject(['webServer', 'sessionController'], (c) => {
    c.effect(() => c.webServer.register({
      kind: 'exact',
      path: TURN_PATH,
      handler: createTurnHandler(c),
    }), 'aipaddle-wecom-bot: turn route')
  })
}
