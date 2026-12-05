import type { IncomingMessage, ServerResponse } from 'node:http'
export interface DeliverablesRoutes {
  list(req: IncomingMessage, res: ServerResponse): void
  file(req: IncomingMessage, res: ServerResponse): void
}
export function createRoutes(opts?: { root?: string; identityFile?: string }): DeliverablesRoutes
export const inject: string[]
export function apply(ctx: unknown): void
