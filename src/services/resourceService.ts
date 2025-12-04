import httpService from '@/services/httpService'
import type { ApiResponse } from '@/types/commonTypes'

// 资源接口
export interface Resource {
  id: string
  status: 'online' | 'offline' | 'unconfigured' | 'protocol_error' | 'auth_failed'
  name: string
  manageIp: string
  cmdbModel: string
  cmdbScheme: string
  category: string
  tags: string[]
  protocols: string[]
  syncTime: string
  // CMDB相关信息
  cmdbId?: string
  vendor?: string
  model?: string
  location?: string
  department?: string
}

// 资源连接配置接口
export interface ResourceConfig {
  id: string
  resourceId: string
  protocol: string
  port: number
  authData: Record<string, any>
  extraParams: Record<string, any>
  authTemplateId?: string  // 添加可选的凭据模板ID字段
}

// 凭据模板接口
export interface AuthTemplate {
  id: string
  name: string
  protocol: string
  authData: Record<string, any>
  extraParams: Record<string, any>
  systemTemplate: boolean
}

// 审计日志接口
export interface AuditLog {
  id: string
  resourceId: string
  changeType: string
  operator: string
  description: string
  oldValue: string
  newValue: string
  createdDate: string
}

// 执行记录接口
export interface ExecutionRecord {
  id: string
  taskType: string
  startTime: string
  endTime: string
  duration: string
  status: 'success' | 'failed' | 'running' | 'cancelled'
  result: string
  operator: string
}

// CMDB 映射配置接口
export interface CmdbMappingConfig {
  id?: string
  schemeCode: string
  modelCode: string
  mapToCategory: string
  fieldMapping: Record<string, any>
  syncFilter?: string
  defaultConnectionConfig?: Record<string, any>
  active?: boolean
}

// 分页查询参数
export interface ResourceQueryParams {
  page: number
  pageSize: number
  keyword?: string
  category?: string
  status?: string
  tags?: string[]
}

// 分页查询结果
export interface ResourcePageResult {
  items: Resource[]
  total: number
  page: number
  pageSize: number
}

// CMDB 映射配置分页查询结果
export interface CmdbMappingConfigPageResult {
  items: CmdbMappingConfig[]
  total: number
  page: number
  pageSize: number
}

// 凭据模板分页查询结果
export interface AuthTemplatePageResult {
  items: AuthTemplate[]
  total: number
  page: number
  pageSize: number
}

// 审计日志分页查询结果
export interface AuditLogPageResult {
  items: AuditLog[]
  total: number
  page: number
  pageSize: number
}

// 执行记录分页查询结果
export interface ExecutionRecordPageResult {
  items: ExecutionRecord[]
  total: number
  page: number
  pageSize: number
}

// 资源相关API
export const resourceApi = {
  // 获取资源列表
  getResourceList: async (params: ResourceQueryParams): Promise<ResourcePageResult> => {
    // 使用专门的资源查询方法，确保参数以扁平化格式发送
    const response = await httpService.getResource<ResourcePageResult>('/resources', params);
    return response;
  },

  // 根据ID获取资源详情
  getResourceById: async (id: string): Promise<Resource> => {
    const response = await httpService.get<Resource>(`/resources/${id}`)
    return response
  },

  // 测试连接
  testConnection: async (id: string): Promise<boolean> => {
    const response = await httpService.post<boolean>(`/resources/${id}/test-connection`)
    return response
  },

  // 批量测试连接
  batchTestConnection: async (ids: string[]): Promise<Record<string, boolean>> => {
    const response = await httpService.post<Record<string, boolean>>('/resources/batch-test-connection', { ids })
    return response
  },

  // 批量打标
  batchTagResources: async (ids: string[], operation: string, tags: Array<{key: string, value: string}>): Promise<Record<string, boolean>> => {
    const formattedTags = tags.map(tag => ({ [tag.key]: tag.value }));
    const response = await httpService.post<Record<string, boolean>>('/resources/batch-tag', { ids, operation, tags: formattedTags })
    return response
  },

  // 批量应用凭据模板
  batchApplyAuthTemplate: async (ids: string[], templateId: string, dryRun: boolean = false): Promise<any> => {
    const response = await httpService.post<any>('/resources/batch-apply-auth-template', { ids, templateId, dryRun })
    return response
  }
}

// 资源连接配置相关API
export const resourceConfigApi = {
  // 为资源创建连接配置
  createConfig: async (config: ResourceConfig): Promise<ResourceConfig> => {
    const response = await httpService.post<ResourceConfig>('/resource-configs', config)
    return response
  },

  // 更新资源连接配置
  updateConfig: async (config: ResourceConfig): Promise<ResourceConfig> => {
    const response = await httpService.put<ResourceConfig>('/resource-configs', config)
    return response
  },

  // 根据ID获取连接配置
  getConfigById: async (id: string): Promise<ResourceConfig> => {
    const response = await httpService.get<ResourceConfig>(`/resource-configs/${id}`)
    return response
  },

  // 根据资源ID获取所有连接配置
  getConfigsByResourceId: async (resourceId: string): Promise<ResourceConfig[]> => {
    const response = await httpService.get<ResourceConfig[]>(`/resource-configs/resource/${resourceId}`)
    return response
  },

  // 删除连接配置
  deleteConfig: async (id: string): Promise<void> => {
    await httpService.delete(`/resource-configs/${id}`)
  },

  // 测试连接配置
  testConnection: async (id: string): Promise<boolean> => {
    const response = await httpService.post<boolean>(`/resource-configs/${id}/test`)
    return response
  }
}

// 凭据模板相关API
export const authTemplateApi = {
  // 创建或更新凭据模板
  saveTemplate: async (template: AuthTemplate): Promise<AuthTemplate> => {
    const response = await httpService.post<AuthTemplate>('/auth-templates', template)
    return response
  },

  // 根据ID获取凭据模板
  getTemplateById: async (id: string): Promise<AuthTemplate> => {
    const response = await httpService.get<AuthTemplate>(`/auth-templates/${id}`)
    return response
  },

  // 根据协议类型获取凭据模板列表
  getTemplatesByProtocol: async (protocol: string): Promise<AuthTemplate[]> => {
    const response = await httpService.get<AuthTemplate[]>(`/auth-templates/by-protocol`, {
      params: { protocol }
    })
    return response
  },

  // 获取所有系统模板
  getSystemTemplates: async (): Promise<AuthTemplate[]> => {
    const response = await httpService.get<AuthTemplate[]>('/auth-templates/system')
    return response
  },

  // 分页查询凭据模板列表
  getTemplateList: async (params: ResourceQueryParams): Promise<AuthTemplatePageResult> => {
    const response = await httpService.get<AuthTemplatePageResult>('/auth-templates', {
      params: {
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword
      }
    })
    return response
  },

  // 删除凭据模板
  deleteTemplate: async (id: string): Promise<void> => {
    await httpService.delete(`/auth-templates/${id}`)
  }
}

// 审计日志相关API
export const auditLogApi = {
  // 创建审计日志
  createAuditLog: async (log: AuditLog): Promise<AuditLog> => {
    const response = await httpService.post<AuditLog>('/audit-logs', log)
    return response
  },

  // 根据ID获取审计日志
  getAuditLogById: async (id: string): Promise<AuditLog> => {
    const response = await httpService.get<AuditLog>(`/audit-logs/${id}`)
    return response
  },

  // 根据资源ID获取审计日志列表
  getAuditLogsByResourceId: async (resourceId: string): Promise<AuditLog[]> => {
    const response = await httpService.get<AuditLog[]>(`/audit-logs/by-resource`, {
      params: { resourceId }
    })
    return response
  },

  // 分页查询审计日志列表
  getAuditLogs: async (params: ResourceQueryParams): Promise<AuditLogPageResult> => {
    const response = await httpService.get<AuditLogPageResult>('/audit-logs', {
      params: {
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword,
        category: params.category, // 这里用category字段传递resourceId
        status: params.status // 这里用status字段传递changeType
      }
    })
    return response
  }
}

// 执行记录相关API
export const executionRecordApi = {
  // 根据资源ID获取执行记录列表
  getExecutionRecordsByResourceId: async (resourceId: string): Promise<ExecutionRecord[]> => {
    const response = await httpService.get<ExecutionRecord[]>(`/execution-records/by-resource`, {
      params: { resourceId }
    })
    return response
  },

  // 分页查询执行记录列表
  getExecutionRecords: async (params: ResourceQueryParams): Promise<ExecutionRecordPageResult> => {
    const response = await httpService.get<ExecutionRecordPageResult>('/execution-records', {
      params: {
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword,
        category: params.category, // 这里用category字段传递resourceId
        status: params.status // 这里用status字段传递taskType
      }
    })
    return response
  }
}

// CMDB 映射配置相关API
export const cmdbMappingConfigApi = {
  // 创建或更新 CMDB 映射配置
  saveConfig: async (config: CmdbMappingConfig): Promise<CmdbMappingConfig> => {
    const response = await httpService.post<CmdbMappingConfig>('/cmdb-mapping-configs', config)
    return response
  },

  // 根据 ID 获取映射配置
  getConfigById: async (id: string): Promise<CmdbMappingConfig> => {
    const response = await httpService.get<CmdbMappingConfig>(`/cmdb-mapping-configs/${id}`)
    return response
  },

  // 根据方案编码和模型编码获取映射配置
  getConfigBySchemeAndModel: async (schemeCode: string, modelCode: string): Promise<CmdbMappingConfig> => {
    const response = await httpService.get<CmdbMappingConfig>('/cmdb-mapping-configs/by-scheme-model', {
      params: { schemeCode, modelCode }
    })
    return response
  },

  // 分页查询映射配置列表
  getConfigList: async (params: ResourceQueryParams): Promise<CmdbMappingConfigPageResult> => {
    const response = await httpService.get<CmdbMappingConfigPageResult>('/cmdb-mapping-configs', {
      params: {
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword
      }
    })
    return response
  },

  // 删除映射配置
  deleteConfig: async (id: string): Promise<void> => {
    await httpService.delete(`/cmdb-mapping-configs/${id}`)
  },

  // 获取所有启用的映射配置
  getActiveConfigs: async (): Promise<CmdbMappingConfig[]> => {
    const response = await httpService.get<CmdbMappingConfig[]>('/cmdb-mapping-configs/active')
    return response
  }
}

// CMDB配置相关API
export const cmdbConfigApi = {
  // 获取所有方案编码
  getSchemeCodes: async (): Promise<string[]> => {
    const response = await httpService.get<string[]>('/cmdb-config/schemes')
    return response
  },

  // 根据方案编码获取模型编码列表
  getModelCodesByScheme: async (schemeCode: string): Promise<string[]> => {
    const response = await httpService.get<string[]>(`/cmdb-config/models?schemeCode=${encodeURIComponent(schemeCode)}`)
    return response
  }
}
