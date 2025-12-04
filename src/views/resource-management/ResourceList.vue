<template>
  <div class="resource-list">
    <!-- 搜索/筛选区 -->
    <n-card title="搜索/筛选" class="search-card">
      <n-space>
        <n-input 
          v-model:value="searchKeyword" 
          placeholder="IP 地址、资源名称、CMDB 模型" 
          style="width: 300px;"
          @keyup.enter="handleSearch"
        />
        
        <n-select 
          v-model:value="selectedCategory" 
          :options="categoryOptions" 
          placeholder="分类" 
          style="width: 150px;"
          clearable
        />
        
        <n-select 
          v-model:value="connectionStatus" 
          :options="statusOptions" 
          placeholder="连接状态" 
          style="width: 150px;"
          clearable
        />
        
        <n-button type="primary" @click="handleSearch">搜索</n-button>
        <n-button @click="handleReset">重置</n-button>
      </n-space>
      
      <!-- 标签筛选 -->
      <div class="tag-filter">
        <span style="margin-right: 10px;">标签:</span>
        <n-tag 
          v-for="tag in selectedTags" 
          :key="tag" 
          closable
          @close="removeSelectedTag(tag)"
        >
          {{ tag }}
        </n-tag>
        <n-input 
          v-model:value="newTag" 
          placeholder="输入标签键值对 (如: Region:BJ)" 
          style="width: 200px; margin-left: 10px;"
          @keyup.enter="addTag"
        />
      </div>
    </n-card>
    
    <!-- 批量操作栏 -->
    <n-card v-if="selectedResources.length > 0" class="batch-actions">
      <n-space>
        <n-button @click="handleBatchTag">批量打标</n-button>
        <n-button @click="handleBatchTest">批量测试连接</n-button>
        <n-button @click="handleBatchAuth">批量关联凭据</n-button>
      </n-space>
    </n-card>
    
    <!-- 数据列表 -->
    <n-card>
      <n-data-table
        :columns="columns"
        :data="resourceData"
        :pagination="pagination"
        :loading="loading"
        striped
        :row-key="(row: Resource) => row.id"
        @update:checked-row-keys="handleCheck"
      />
    </n-card>
    
    <!-- 批量打标签弹窗 -->
    <n-modal v-model:show="showBatchTagModal" preset="card" style="width: 600px;" title="批量打标签">
      <n-form :model="batchTagForm" ref="batchTagFormRef">
        <n-form-item label="标签操作">
          <n-radio-group v-model:value="batchTagForm.operation">
            <n-radio value="add">添加标签</n-radio>
            <n-radio value="remove">移除标签</n-radio>
          </n-radio-group>
        </n-form-item>
        
        <n-form-item label="标签">
          <n-dynamic-input 
            v-model:value="batchTagForm.tags"
            placeholder="添加标签"
          >
            <template #default="{ value, index }">
              <n-input 
                v-model:value="value.key" 
                placeholder="标签键" 
                style="margin-right: 10px; flex: 1;"
              />
              <n-input 
                v-model:value="value.value" 
                placeholder="标签值" 
                style="flex: 1;"
              />
            </template>
          </n-dynamic-input>
        </n-form-item>
      </n-form>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showBatchTagModal = false">取消</n-button>
          <n-button type="primary" @click="confirmBatchTag">确认</n-button>
        </n-space>
      </template>
    </n-modal>
    
    <!-- 批量应用凭据模板弹窗 -->
    <n-modal v-model:show="showBatchAuthModal" preset="card" style="width: 500px;" title="批量应用凭据模板">
      <n-form :model="batchAuthForm" ref="batchAuthFormRef">
        <n-form-item label="凭据模板">
          <n-select 
            v-model:value="batchAuthForm.templateId" 
            :options="authTemplateOptions" 
            placeholder="选择凭据模板"
          />
        </n-form-item>
        
        <n-form-item label="Dry Run 模式">
          <n-checkbox v-model:checked="batchAuthForm.dryRun">
            预览将被修改的设备列表
          </n-checkbox>
        </n-form-item>
      </n-form>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showBatchAuthModal = false">取消</n-button>
          <n-button type="primary" @click="confirmBatchAuth">确认</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, h, onMounted } from 'vue'
import { 
  NCard, 
  NInput, 
  NSelect, 
  NButton, 
  NSpace, 
  NTag, 
  NDataTable,
  NAvatar,
  NTooltip,
  NBadge,
  NModal,
  NForm,
  NFormItem,
  NRadioGroup,
  NRadio,
  NDynamicInput,
  NAlert,
  NCheckbox
} from 'naive-ui'
import type { DataTableColumns, FormInst } from 'naive-ui'
import { resourceApi, authTemplateApi, type Resource, type AuthTemplate } from '@/services/resourceService'
import { useRouter } from 'vue-router'

// 路由
const router = useRouter()

// 搜索相关
const searchKeyword = ref('')
const selectedCategory = ref<string | null>(null)
const connectionStatus = ref<string | null>(null)
const selectedTags = ref<string[]>([])
const newTag = ref('')

// 分类选项
const categoryOptions = [
  { label: '网络设施', value: 'NETWORK' },
  { label: '计算主机', value: 'HOST' },
  { label: '数据库', value: 'DB' },
  { label: '中间件', value: 'MW' },
  { label: '应用实例', value: 'APP' },
  { label: '容器/Pod', value: 'CONTAINER' }
]

// 状态选项
const statusOptions = [
  { label: '在线', value: 'online' },
  { label: '认证失败', value: 'auth_failed' },
  { label: '离线', value: 'offline' },
  { label: '未配置', value: 'unconfigured' },
  { label: '协议异常', value: 'protocol_error' }
]

// 批量操作
const selectedResources = ref<string[]>([])

// 批量打标签弹窗
const showBatchTagModal = ref(false)
const batchTagFormRef = ref<FormInst | null>(null)
const batchTagForm = reactive({
  operation: 'add',
  tags: [] as Array<{key: string, value: string}>
})

// 批量应用凭据模板弹窗
const showBatchAuthModal = ref(false)
const batchAuthFormRef = ref<FormInst | null>(null)
const batchAuthForm = reactive({
  templateId: '',
  dryRun: false
})

// 凭据模板选项
const authTemplateOptions = ref<Array<{label: string, value: string}>>([])

// 表格数据
const loading = ref(false)
const resourceData = ref<Resource[]>([])

const pagination = reactive({
  page: 1,
  pageSize: 10,
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [10, 20, 50],
  onChange: (page: number) => {
    pagination.page = page
    loadData()
  },
  onUpdatePageSize: (pageSize: number) => {
    pagination.pageSize = pageSize
    pagination.page = 1
    loadData()
  }
})

// 表格列定义
const createColumns = (): DataTableColumns<Resource> => {
  return [
    {
      type: 'selection',
      fixed: 'left'
    },
    {
      title: '状态',
      key: 'status',
      width: 100,
      render(row) {
        const statusMap: Record<string, { type: string, text: string, color: string }> = {
          online: { type: 'success', text: '在线', color: '#18a058' },
          offline: { type: 'error', text: '离线', color: '#d03050' },
          unconfigured: { type: 'default', text: '未配置', color: '#c0c4cc' },
          protocol_error: { type: 'warning', text: '协议异常', color: '#f0a020' },
          auth_failed: { type: 'error', text: '认证失败', color: '#d03050' }
        }
        
        const status = statusMap[row.status] || { type: 'default', text: '未知', color: '#c0c4cc' }
        
        return h(NTooltip, {}, {
          trigger: () => h('div', { style: 'display: flex; align-items: center;' }, [
            h('div', {
              style: `width: 12px; height: 12px; border-radius: 50%; background-color: ${status.color}; margin-right: 8px;`
            }),
            h('span', status.text)
          ]),
          default: () => getStatusDescription(row.status)
        })
      }
    },
    {
      title: '名称',
      key: 'name',
      width: 150,
      render(row) {
        return h(NButton, {
          type: 'primary',
          text: true,
          onClick: () => handleViewDetail(row.id)
        }, { default: () => row.name || '-' })
      }
    },
    {
      title: '管理 IP',
      key: 'manageIp',
      width: 120,
      render(row) {
        return h(NButton, {
          text: true,
          onClick: () => copyToClipboard(row.manageIp)
        }, { default: () => row.manageIp || '-' })
      }
    },
    {
      title: '原始类型',
      key: 'cmdbModel',
      width: 150,
      render(row) {
        return row.cmdbModel || '-'
      }
    },
    {
      title: '内部大类',
      key: 'category',
      width: 120,
      render(row) {
        const categoryMap: Record<string, string> = {
          NETWORK: '网络设施',
          HOST: '计算主机',
          DB: '数据库',
          MW: '中间件',
          APP: '应用实例',
          CONTAINER: '容器/Pod'
        }
        
        return categoryMap[row.category] || row.category || '-'
      }
    },
    {
      title: '标签',
      key: 'tags',
      width: 200,
      render(row) {
        if (!row.tags || row.tags.length === 0) {
          return '-'
        }
        
        const displayedTags = row.tags.slice(0, 3)
        const remainingCount = row.tags.length - 3
        
        return h('div', { style: 'display: flex; flex-wrap: wrap; gap: 4px;' }, [
          ...displayedTags.map(tag => 
            h(NTag, { size: 'small' }, { default: () => tag })
          ),
          remainingCount > 0 ? 
            h(NTooltip, {}, {
              trigger: () => h(NTag, { size: 'small' }, { default: () => `+${remainingCount} more` }),
              default: () => h('div', { style: 'max-width: 300px;' }, [
                ...row.tags.map(tag => 
                  h(NTag, { size: 'small', style: 'margin: 2px;' }, { default: () => tag })
                )
              ])
            }) : null
        ])
      }
    },
    {
      title: '已配置协议',
      key: 'protocols',
      width: 150,
      render(row) {
        if (!row.protocols || row.protocols.length === 0) {
          return h(NTag, { type: 'default', size: 'small' }, { default: () => '无连接' })
        }
        
        return h('div', { style: 'display: flex; flex-wrap: wrap; gap: 4px;' }, [
          ...row.protocols.map(protocol => 
            h(NTag, { type: 'success', size: 'small' }, { default: () => protocol })
          )
        ])
      }
    },
    {
      title: '同步时间',
      key: 'syncTime',
      width: 160,
      render(row) {
        return row.syncTime || '-'
      }
    },
    {
      title: '操作',
      key: 'actions',
      width: 150,
      fixed: 'right',
      render(row) {
        return h(NSpace, { wrap: false }, {
          default: () => [
            h(NButton, {
              size: 'small',
              onClick: () => handleConfigureConnection(row.id)
            }, { default: () => '配置连接' }),
            h(NButton, {
              size: 'small',
              type: 'primary',
              onClick: () => handleTestConnection(row.id)
            }, { default: () => '测试连接' }),
            h(NButton, {
              size: 'small',
              type: 'info',
              onClick: () => handleViewDetail(row.id)
            }, { default: () => '详情' })
          ]
        })
      }
    }
  ]
}

const columns = createColumns()

// 获取状态描述
const getStatusDescription = (status: string) => {
  const descriptions: Record<string, string> = {
    online: '端口通且最近一次认证成功',
    auth_failed: '端口通但认证失败，凭据无效',
    offline: '端口不通',
    unconfigured: '尚未配置连接信息',
    protocol_error: '协议异常'
  }
  return descriptions[status] || '未知状态'
}

// 标签处理函数
const addTag = () => {
  if (newTag.value && !selectedTags.value.includes(newTag.value)) {
    selectedTags.value.push(newTag.value)
    newTag.value = ''
    handleSearch() // 添加标签后自动搜索
  }
}

const removeSelectedTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
    handleSearch() // 移除标签后自动搜索
  }
}

// 操作函数
const loadData = async () => {
  loading.value = true
  try {
    const result = await resourceApi.getResourceList({
      page: pagination.page,
      pageSize: pagination.pageSize,
      keyword: searchKeyword.value || undefined,
      category: selectedCategory.value || undefined,
      status: connectionStatus.value || undefined,
      tags: selectedTags.value.length > 0 ? selectedTags.value : undefined
    })
    
    console.log('API Response:', result); // 调试信息
    
    resourceData.value = result.items
    pagination.itemCount = result.total
    
    console.log('Resource Data:', resourceData.value); // 调试信息
  } catch (error) {
    console.error('加载资源数据失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  loadData()
}

const handleReset = () => {
  searchKeyword.value = ''
  selectedCategory.value = null
  connectionStatus.value = null
  selectedTags.value = []
  pagination.page = 1
  loadData()
}

const handleCheck = (rowKeys: any[]) => {
  selectedResources.value = rowKeys as string[]
}

const handleBatchTag = () => {
  showBatchTagModal.value = true
}

const confirmBatchTag = async () => {
  if (selectedResources.value.length === 0) {
    alert('请先选择要操作的资源')
    return
  }
  
  try {
    const result = await resourceApi.batchTagResources(
      selectedResources.value,
      batchTagForm.operation,
      batchTagForm.tags
    )
    
    console.log('批量打标签结果:', result)
    alert(`批量打标签完成，成功: ${Object.values(result).filter(v => v).length}，失败: ${Object.values(result).filter(v => !v).length}`)
    showBatchTagModal.value = false
    await loadData() // 刷新数据
  } catch (error) {
    console.error('批量打标签失败:', error)
    alert('批量打标签失败')
  }
}

const handleBatchTest = async () => {
  if (selectedResources.value.length === 0) {
    alert('请先选择要操作的资源')
    return
  }
  
  loading.value = true
  try {
    const result = await resourceApi.batchTestConnection(selectedResources.value)
    console.log('批量测试连接结果:', result)
    alert(`批量测试完成，成功: ${Object.values(result).filter(v => v).length}，失败: ${Object.values(result).filter(v => !v).length}`)
    await loadData() // 刷新数据以更新状态
  } catch (error) {
    console.error('批量测试连接失败:', error)
    alert('批量测试连接失败')
  } finally {
    loading.value = false
  }
}

// 加载凭据模板
const loadAuthTemplates = async () => {
  try {
    const templates = await authTemplateApi.getSystemTemplates()
    authTemplateOptions.value = templates.map(template => ({
      label: template.name,
      value: template.id
    }))
  } catch (error) {
    console.error('加载凭据模板失败:', error)
  }
}

const handleBatchAuth = () => {
  if (selectedResources.value.length === 0) {
    alert('请先选择要操作的资源')
    return
  }
  
  showBatchAuthModal.value = true
}

const confirmBatchAuth = async () => {
  if (selectedResources.value.length === 0 || !batchAuthForm.templateId) {
    alert('请先选择要操作的资源和凭据模板')
    return
  }
  
  try {
    const result = await resourceApi.batchApplyAuthTemplate(
      selectedResources.value,
      batchAuthForm.templateId,
      batchAuthForm.dryRun
    )
    
    console.log('批量应用凭据模板结果:', result)
    
    if (batchAuthForm.dryRun) {
      alert(`Dry Run模式：将影响 ${result.affectedCount}/${result.totalCount} 个设备`)
    } else {
      alert(`批量应用凭据模板完成，已影响 ${result.affectedCount}/${result.totalCount} 个设备`)
    }
    
    showBatchAuthModal.value = false
    
    if (!batchAuthForm.dryRun) {
      await loadData() // 刷新数据
    }
  } catch (error) {
    console.error('批量应用凭据模板失败:', error)
    alert('批量应用凭据模板失败')
  }
}

const handleViewDetail = (id: string) => {
  router.push(`/resource-management/detail/${id}`)
}

const handleConfigureConnection = (id: string) => {
  router.push(`/resource-management/detail/${id}`)
}

const handleTestConnection = async (id: string) => {
  loading.value = true
  try {
    const result = await resourceApi.testConnection(id)
    alert(result ? '连接测试成功' : '连接测试失败')
    await loadData() // 刷新数据以更新状态
  } catch (error) {
    console.error('测试连接失败:', error)
    alert('测试连接失败')
  } finally {
    loading.value = false
  }
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
  console.log('已复制到剪贴板:', text)
}

onMounted(() => {
  loadData()
  loadAuthTemplates()
})
</script>

<style scoped>
.resource-list {
  padding: 16px;
}

.search-card {
  margin-bottom: 16px;
}

.batch-actions {
  margin-bottom: 16px;
}

.tag-filter {
  display: flex;
  align-items: center;
  margin-top: 10px;
}
</style>