// 宿主半只做挂载占位：画布全部在浏览器侧，数据走网关既有的 /__aipaddle/api/workflows。
// 不注册路由、不碰数据库，避免和网关的校验、deadline、记账逻辑分叉。
export const inject = []

export function apply() {}
