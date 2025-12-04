import httpService from '@/services/httpService'
import type { ApiResponse } from '@/types/commonTypes'

// 标签分类接口
export interface TagCategory {
  id?: string
  createdBy?: string
  createdDate?: string
  lastModifiedBy?: string
  lastModifiedDate?: string
  name: string
  code: string
  description?: string
  exclusive?: boolean
  sortOrder?: number
  color?: string
}

// 标签值接口
export interface TagValue {
  id?: string
  createdBy?: string
  createdDate?: string
  lastModifiedBy?: string
  lastModifiedDate?: string
  name: string
  value: string
  color?: string
  description?: string
}

// 带分类信息的标签值接口
export interface TagValueWithCategory extends TagValue {
  categoryId: string
  categoryName: string
}

const API_BASE_URL = '/tags'

// 标签分类相关API
export const tagCategoryApi = {
  // 获取所有标签分类
  getAllTagCategories: () => {
    return httpService.get<TagCategory[]>(`${API_BASE_URL}/categories`)
  },

  // 根据ID获取标签分类
  getTagCategoryById: (id: string) => {
    return httpService.get<TagCategory>(`${API_BASE_URL}/categories/${id}`)
  },

  // 创建标签分类
  createTagCategory: (data: Omit<TagCategory, 'id'>) => {
    return httpService.post<TagCategory>(`${API_BASE_URL}/categories`, data)
  },

  // 更新标签分类
  updateTagCategory: (id: string, data: Partial<TagCategory>) => {
    return httpService.put<TagCategory>(`${API_BASE_URL}/categories/${id}`, data)
  },

  // 删除标签分类
  deleteTagCategory: (id: string) => {
    return httpService.delete<void>(`${API_BASE_URL}/categories/${id}`)
  }
}

// 标签值相关API
export const tagValueApi = {
  // 获取所有标签值
  getAllTagValues: () => {
    return httpService.get<TagValue[]>(`${API_BASE_URL}/values`)
  },

  // 获取所有带分类信息的标签值
  getAllTagValuesWithCategory: () => {
    return httpService.get<TagValueWithCategory[]>(`${API_BASE_URL}/values-with-category`)
  },

  // 根据ID获取标签值
  getTagValueById: (id: string) => {
    return httpService.get<TagValue>(`${API_BASE_URL}/values/${id}`)
  },

  // 根据分类ID获取标签值列表
  getTagValuesByCategoryId: (categoryId: string) => {
    return httpService.get<TagValue[]>(`${API_BASE_URL}/categories/${categoryId}/values`)
  },

  // 创建标签值
  createTagValue: (categoryId: string, data: Omit<TagValue, 'id'>) => {
    return httpService.post<TagValue>(`${API_BASE_URL}/categories/${categoryId}/values`, data)
  },

  // 更新标签值
  updateTagValue: (id: string, data: Partial<TagValue>) => {
    return httpService.put<TagValue>(`${API_BASE_URL}/values/${id}`, data)
  },

  // 删除标签值
  deleteTagValue: (id: string) => {
    return httpService.delete<void>(`${API_BASE_URL}/values/${id}`)
  }
}