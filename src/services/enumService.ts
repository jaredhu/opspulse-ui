import axios from 'axios'

// 枚举元数据接口
export interface EnumMetadata {
  code: string
  description: string
  i18nKey: string
}

// 获取资源分类枚举
export const getResourceCategories = async (): Promise<EnumMetadata[]> => {
  try {
    const response = await axios.get<EnumMetadata[]>('/api/enums/resource-categories')
    return response.data
  } catch (error) {
    console.error('获取资源分类枚举失败:', error)
    throw error
  }
}

// 获取资源状态枚举
export const getResourceStatuses = async (): Promise<EnumMetadata[]> => {
  try {
    const response = await axios.get<EnumMetadata[]>('/api/enums/resource-statuses')
    return response.data
  } catch (error) {
    console.error('获取资源状态枚举失败:', error)
    throw error
  }
}

// 获取所有枚举信息
export const getAllEnums = async (): Promise<{categories: EnumMetadata[], statuses: EnumMetadata[]}> => {
  try {
    const response = await axios.get<{categories: EnumMetadata[], statuses: EnumMetadata[]}>('/api/enums')
    return response.data
  } catch (error) {
    console.error('获取所有枚举信息失败:', error)
    throw error
  }
}

// 缓存枚举数据
let cachedCategories: EnumMetadata[] | null = null
let cachedStatuses: EnumMetadata[] | null = null

// 获取缓存的资源分类枚举
export const getCachedResourceCategories = async (): Promise<EnumMetadata[]> => {
  if (!cachedCategories) {
    cachedCategories = await getResourceCategories()
  }
  return cachedCategories
}

// 获取缓存的资源状态枚举
export const getCachedResourceStatuses = async (): Promise<EnumMetadata[]> => {
  if (!cachedStatuses) {
    cachedStatuses = await getResourceStatuses()
  }
  return cachedStatuses
}

// 根据代码获取分类描述
export const getCategoryDescription = async (code: string): Promise<string> => {
  const categories = await getCachedResourceCategories()
  const category = categories.find(cat => cat.code === code)
  return category ? category.description : code
}

// 根据代码获取状态描述
export const getStatusDescription = async (code: string): Promise<string> => {
  const statuses = await getCachedResourceStatuses()
  const status = statuses.find(stat => stat.code === code)
  return status ? status.description : code
}

// 根据代码获取状态类型（用于标签颜色）
export const getStatusType = (code: string): string => {
  const typeMap: Record<string, string> = {
    'online': 'success',
    'offline': 'error',
    'unconfigured': 'default',
    'protocol_error': 'warning',
    'auth_failed': 'error'
  }
  return typeMap[code] || 'default'
}