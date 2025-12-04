import axios from 'axios'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { getCurrentLanguage } from '../i18n'

// API响应类型
export interface ApiResponse<T = any> {
  code: string
  message: string
  data: T
  success: boolean
}

// 创建axios实例
const httpService = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
httpService.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加语言头信息，对应后端的LocaleUtils.COMMON_LANG_HEADER
    const language = getCurrentLanguage()
    config.headers['lang'] = language === 'zh-CN' ? 'zh_CN' : 'en_US'

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
httpService.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const data = response.data

    // 如果是成功响应，直接返回data字段
    if (data.success) {
      return data.data
    }

    // 如果是错误响应，抛出错误（错误消息已经由后端国际化处理）
    const error = new Error(data.message || 'Request failed')
    return Promise.reject(error)
  },
  (error) => {
    // 处理HTTP错误
    if (error.response) {
      const status = error.response.status
      const data = error.response.data as ApiResponse

      // 如果后端返回了JsonResponse格式的错误消息，使用后端的消息（已国际化）
      if (data && data.message) {
        return Promise.reject(new Error(data.message))
      }

      // 如果没有详细错误信息，根据状态码生成通用错误消息
      let message = 'Network Error'
      switch (status) {
        case 400:
          message = 'Bad Request'
          break
        case 401:
          message = 'Unauthorized'
          break
        case 403:
          message = 'Forbidden'
          break
        case 404:
          message = 'API endpoint not found'
          break
        case 500:
          message = 'Internal Server Error'
          break
        default:
          message = `HTTP Error ${status}`
      }

      return Promise.reject(new Error(message))
    }

    // 网络错误或请求超时
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request Timeout'))
    }

    return Promise.reject(new Error('Network Error'))
  }
)

// 通用请求方法
export default {
  get<T = any>(url: string, params?: any): Promise<T> {
    return httpService.get(url, { params })
  },

  post<T = any, D = any>(url: string, data?: D): Promise<T> {
    return httpService.post(url, data)
  },

  put<T = any, D = any>(url: string, data?: D): Promise<T> {
    return httpService.put(url, data)
  },

  delete<T = any>(url: string, params?: any): Promise<T> {
    return httpService.delete(url, { params })
  },

  patch<T = any, D = any>(url: string, data?: D): Promise<T> {
    return httpService.patch(url, data)
  },

  // 专门用于资源查询的方法，使用扁平化参数格式
  getResource<T = any>(url: string, params?: any): Promise<T> {
    if (!params) {
      return httpService.get(url)
    }

    // 手动构建查询参数，确保使用扁平化格式
    const searchParams = new URLSearchParams()
    
    Object.keys(params).forEach(key => {
      const value = params[key]
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          // 对于数组参数，添加多个同名参数
          value.forEach(item => {
            searchParams.append(key, item.toString())
          })
        } else {
          searchParams.append(key, value.toString())
        }
      }
    })
    
    // 构建完整的URL
    let fullUrl = url
    if (searchParams.toString()) {
      fullUrl += '?' + searchParams.toString()
    }
    
    return httpService.get(fullUrl)
  }
}