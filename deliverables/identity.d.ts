export interface Identity {
  userId: string
  name: string
  role: string
  tenantId: string
}
export type IdentityRead = { ok: true; identity: Identity } | { ok: false; error: 'identity_unavailable' }
export function readIdentity(file: string | undefined): IdentityRead
