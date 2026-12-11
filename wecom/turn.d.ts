// 给测试与容器侧调用方的类型声明；实现见 turn.js。
export type TurnStatus = 'idle' | 'timeout' | 'input-required'

export type TurnFrame =
  | { type: 'accepted'; sessionId: string }
  | { type: 'delta'; text: string }
  | { type: 'done'; sessionId: string; status: TurnStatus; text: string; cursor: number; truncated: boolean }

export type TurnValue = {
  turnId: string
  chatKey: string
  text: string
  images: { mediaType: string; data: string; name?: string }[]
  afterSeq?: number
  waitMs: number
}

export const TURN_PATH = '/aipaddle/wecom-bot/turn'
export function sessionIdFor(identity: { tenantId: string; userId: string }, chatKey: string): string
export function validateTurnRequest(input: unknown): { ok: true; value: TurnValue } | { ok: false; error: string }
export function textOfEntry(entry: unknown): string
export function textFromWait(value: unknown): string
export function createTurnHandler(
  ctx: unknown,
  options?: { log?: (line: string, fields?: Record<string, unknown>) => void },
): (req: unknown, res: unknown) => Promise<void>