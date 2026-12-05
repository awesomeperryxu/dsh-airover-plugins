// 当前成员身份：supervisor 每次转发前重写该文件，进程与成员一一绑定。
// 文件缺失或损坏都按「身份失效」处理，调用方不得退化成匿名。
import { readFileSync } from 'node:fs'

export function readIdentity(file) {
  if (typeof file !== 'string' || file === '') return { ok: false, error: 'identity_unavailable' }
  let raw
  try { raw = JSON.parse(readFileSync(file, 'utf8')) } catch { return { ok: false, error: 'identity_unavailable' } }
  if (!raw || typeof raw !== 'object' || typeof raw.userId !== 'string' || raw.userId === '') {
    return { ok: false, error: 'identity_unavailable' }
  }
  return {
    ok: true,
    identity: {
      userId: raw.userId,
      name: typeof raw.name === 'string' ? raw.name : '',
      role: typeof raw.role === 'string' ? raw.role : '',
      tenantId: typeof raw.tenantId === 'string' ? raw.tenantId : '',
    },
  }
}
