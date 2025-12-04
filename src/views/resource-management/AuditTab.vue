<template>
  <div class="audit-tab">
    <!-- 筛选条件 -->
    <n-card title="筛选条件" class="filter-card">
      <n-space>
        <n-date-picker 
          v-model:value="dateRange" 
          type="daterange" 
          clearable
          style="width: 300px;"
        />
        
        <n-select 
          v-model:value="selectedChangeType" 
          :options="changeTypeOptions" 
          placeholder="变更类型" 
          style="width: 200px;"
          clearable
        />
        
        <n-input 
          v-model:value="operator" 
          placeholder="操作人" 
          style="width: 200px;"
          clearable
        />
        
        <n-button type="primary" @click="handleSearch">搜索</n-button>
        <n-button @click="handleReset">重置</n-button>
      </n-space>
    </n-card>
    
    <!-- 变更记录列表 -->
    <n-card>
      <n-data-table
        :columns="columns"
        :data="auditData"
        :pagination="pagination"
        :loading="loading"
        striped
      />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, h, onMounted } from 'vue'
import { 
  NCard, 
  NDatePicker, 
  NSelect, 
  NInput,
  NButton, 
  NSpace, 
  NDataTable,
  NTag,
  NTooltip
} from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { auditLogApi, type AuditLog } from '@/services/resourceService'

// Props
const props = defineProps<{
  resourceId?: string
}>()

// 筛选条件
const dateRange = ref<[number, number] | null>(null)
const selectedChangeType = ref<string | null>(null)
const operator = ref('')

// 变更类型选项
const changeTypeOptions = [
  { label: '连接配置创建', value: 'CONNECTION_CONFIG_CREATED' },
  { label: '连接配置更新', value: 'CONNECTION_CONFIG_UPDATED' },
  { label: '连接配置删除', value: 'CONNECTION_CONFIG_DELETED' },
  { label: '标签添加', value: 'TAG_ADDED' },
  { label: '标签移除', value: 'TAG_REMOVED' },
  { label: '资源同步', value: 'RESOURCE_SYNCED' }
]

// 表格数据
const loading = ref(false)
const auditData = ref<AuditLog[]>([])

// 分页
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
const createColumns = (): DataTableColumns<AuditLog> => {
  return [
    {
      title: '资源ID',
      key: 'resourceId',
      width: 120
    },
    {
      title: '变更类型',
      key: 'changeType',
      width: 150,
      render(row) {
        const typeMap: Record<string, string> = {
          CONNECTION_CONFIG_CREATED: '连接配置创建',
          CONNECTION_CONFIG_UPDATED: '连接配置更新',
          CONNECTION_CONFIG_DELETED: '连接配置删除',
          TAG_ADDED: '标签添加',
          TAG_REMOVED: '标签移除',
          RESOURCE_SYNCED: '资源同步'
        }
        
        return typeMap[row.changeType] || row.changeType
      }
    },
    {
      title: '变更时间',
      key: 'createdDate',
      width: 160
    },
    {
      title: '操作人',
      key: 'operator',
      width: 100
    },
    {
      title: '变更描述',
      key: 'description',
      width: 200
    },
    {
      title: '原值',
      key: 'oldValue',
      width: 150,
      render(row) {
        if (!row.oldValue || row.oldValue === 'null' || row.oldValue === '{}') {
          return '-'
        }
        
        // 如果值很长，显示部分内容并提供tooltip
        if (row.oldValue.length > 50) {
          return h(NTooltip, {}, {
            trigger: () => h('span', row.oldValue.substring(0, 50) + '...'),
            default: () => h('div', { style: 'max-width: 400px; word-wrap: break-word;' }, row.oldValue)
          })
        }
        return row.oldValue
      }
    },
    {
      title: '新值',
      key: 'newValue',
      width: 150,
      render(row) {
        if (!row.newValue || row.newValue === 'null' || row.newValue === '{}') {
          return '-'
        }
        
        // 如果值很长，显示部分内容并提供tooltip
        if (row.newValue.length > 50) {
          return h(NTooltip, {}, {
            trigger: () => h('span', row.newValue.substring(0, 50) + '...'),
            default: () => h('div', { style: 'max-width: 400px; word-wrap: break-word;' }, row.newValue)
          })
        }
        return row.newValue
      }
    },
    {
      title: '操作',
      key: 'actions',
      width: 100,
      fixed: 'right',
      render(row) {
        return h(NButton, {
          size: 'small',
          type: 'primary',
          onClick: () => handleViewDetail(row.id)
        }, { default: () => '详情' })
      }
    }
  ]
}

const columns = createColumns()

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    const result = await auditLogApi.getAuditLogs({
      page: pagination.page,
      pageSize: pagination.pageSize,
      category: props.resourceId, // 使用category字段传递resourceId
      keyword: operator.value || undefined,
      status: selectedChangeType.value || undefined
    })
    auditData.value = result.items
    pagination.itemCount = result.total
  } catch (error) {
    console.error('加载审计日志失败:', error)
  } finally {
    loading.value = false
  }
}

// 操作函数
const handleSearch = () => {
  console.log('执行搜索:', {
    dateRange: dateRange.value,
    changeType: selectedChangeType.value,
    operator: operator.value
  })
  pagination.page = 1
  loadData()
}

const handleReset = () => {
  dateRange.value = null
  selectedChangeType.value = null
  operator.value = ''
  pagination.page = 1
  loadData()
}

const handleViewDetail = (id: string) => {
  console.log('查看详情:', id)
  // 这里应该显示详细信息弹窗或跳转到详情页
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.audit-tab {
  padding: 16px;
}

.filter-card {
  margin-bottom: 16px;
}
</style>