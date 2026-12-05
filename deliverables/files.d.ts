export type DeliverableFile = { path: string; size: number; mtime: string; readable: boolean }
export type ListOptions = { maxFiles?: number; maxDepth?: number }
export function resolveInside(root: string, rel: string): string
export function canRead(abs: string): boolean
export function listFiles(root: string, opts?: ListOptions): { files: DeliverableFile[]; truncated: boolean }
export function kindOf(name: string): 'image' | 'text' | 'binary'
export function previewMimeOf(name: string): string
export function baseNameOf(p: string): string
