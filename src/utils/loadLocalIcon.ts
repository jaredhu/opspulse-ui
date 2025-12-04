/**
 * 加载本地图标
 * @param name 图标名称
 * @returns 图标 SVG 内容的 Promise
 */
export async function loadLocalIcon(name: string): Promise<string | undefined> {
  try {
    // 动态导入图标
    const module = await import(`../components/icons/local/${name}.svg`)
    return module.default
  } catch (error) {
    console.warn(`Local icon "${name}" not found`)
    return undefined
  }
}