// 通用类型定义
export interface PageRequest {
  page: number
  limit: number
  sort?: string
  param?: Record<string, unknown>
}

export interface PageResponse<T> {
  content: T[]
  total: number
  number: number
  size: number
  totalPages: number
  totalElements: number
  hasNext: boolean
  hasPrevious: boolean
  first: boolean
  last: boolean
}

// 通用查询条件
export interface BaseQuery {
  keyword?: string
}

// 通用表单状态
export interface FormState {
  loading: boolean
  submitting: boolean
}

// 通用模态框状态
export interface ModalState {
  visible: boolean
  mode: 'create' | 'edit' | 'view'
}

// 通用操作响应
export interface ApiResponse<T> {
  code: string
  message: string
  data: T
  success: boolean
}

// 通用选项
export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

// 表格列配置
export interface TableColumn {
  key: string
  title: string
  width?: number | string
  minWidth?: number | string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  filterable?: boolean
  fixed?: 'left' | 'right'
}

import type { Component } from 'vue'

// 操作按钮配置
export interface ActionButton {
  type?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
  size?: 'tiny' | 'small' | 'medium' | 'large'
  label: string
  icon?: Component
  disabled?: boolean
  loading?: boolean
  onClick: () => void
}