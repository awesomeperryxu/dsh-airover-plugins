// 宿主半（ADR-0012 §3）：提供 ctx.airover 契约。能力全部按需探测，
// 未接入 AIPaddle（社区自装场景）时 identity() 返回 null、api() 抛 AiroverUnavailable。
import { readFileSync } from 'node:fs'

export const inject = []

export class AiroverUnavailable extends Error {
  constructor(message = '未接入 AIPaddle') {
    super(message)
    this.name = 'AiroverUnavailable'
  }
}

/** 网关地址一律由服务注入，包内不得硬编码。 */
function gatewayBase() {
  const base = process.env.AIROVER_GATEWAY_URL ?? process.env.AIPADDLE_GATEWAY_URL
  if (!base) throw new AiroverUnavailable('未配置 AIROVER_GATEWAY_URL')
  return base.replace(/\/+$/, '')
}

function identity() {
  try {
    const id = JSON.parse(readFileSync(process.env.AIPADDLE_IDENTITY_FILE ?? '', 'utf8'))
    return {
      orgId: id.tenantId,
      memberId: id.userId,
      role: id.role,
      displayName: id.name,
      orgName: id.tenantName,
      deptId: id.deptId ?? null,
    }
  } catch {
    return null
  }
}

async function api(method, path, body) {
  const url = gatewayBase() + path
  const r = await fetch(url, {
    method,
    headers: body ? { 'content-type': 'application/json', 'x-aipaddle-csrf': '1' } : { 'x-aipaddle-csrf': '1' },
    body: body ? JSON.stringify(body) : undefined,
  }).catch(() => {
    throw new AiroverUnavailable('网关不可达')
  })
  const data = await r.json().catch(() => null)
  if (!r.ok) throw new Error(data?.error ?? String(r.status))
  return data
}

export function apply(ctx) {
  ctx.provide('airover', { api, identity })
}
