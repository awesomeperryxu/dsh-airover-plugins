// 宿主半：媒体 API 全部在网关（/__aipaddle/api/org/media/*），容器侧不挂路由、不持凭据。
// 这个包只提供浏览器子页；加载即生效，inject 保持空数组。
export const inject = []

export function apply() {}
