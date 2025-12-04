// 日期格式化工具
export const formatDate = (dateString: string | undefined): string => {
  if (!dateString) return '-'
  return new Date(dateString).toLocaleString('zh-CN')
}

// 字符串截断工具
export const truncateText = (text: string, maxLength: number = 50): string => {
  if (!text) return '-'
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
}

// 空值处理工具
export const formatValue = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '-'
  return String(value)
}

// 分页参数转换工具
export const convertToPageRequest = (params: {
  page?: number
  size?: number
  sortBy?: string
  sortDirection?: string
}) => ({
  page: params.page || 1,
  size: params.size || 20,
  sortBy: params.sortBy || 'createdDate',
  sortDirection: params.sortDirection || 'desc'
})

// 获取文件扩展名
export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop()?.toLowerCase() || ''
}

// 验证邮箱格式
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// 验证手机号格式
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

// 深度克隆对象
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj))
}

// 防抖函数
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// 节流函数
export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0
  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      func(...args)
    }
  }
}

/**
 * Transform record to option
 *
 * @param record Record
 */
export function transformRecordToOption<T extends Record<string, string>>(record: T) {
  return Object.entries(record).map(([value, label]) => ({
    value,
    label
  })) as Array<{ value: keyof T; label: T[keyof T] }>;
}

/**
 * Toggle html class
 *
 * @param className Class name
 */
export function toggleHtmlClass(className: string) {
  const htmlElement = document.documentElement;
  
  return {
    add: () => htmlElement.classList.add(className),
    remove: () => htmlElement.classList.remove(className),
    toggle: () => htmlElement.classList.toggle(className),
    has: () => htmlElement.classList.contains(className)
  };
}
