<template>
  <div class="execution-history-tab">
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
          v-model:value="selectedTaskType" 
          :options="taskTypeOptions" 
          placeholder="任务类型" 
          style="width: 200px;"
          clearable
        />
        
        <n-select 
          v-model:value="selectedStatus" 
          :options="statusOptions" 
          placeholder="执行状态" 
          style="width: 200px;"
          clearable
        />
        
        <n-button type="primary" @click="handleSearch">搜索</n-button>
        <n-button @click="handleReset">重置</n-button>
      </n-space>
    </n-card>
    
    <!-- 执行记录列表 -->
    <n-card>
      <n-data-table
        :columns="columns"
        :data="executionData"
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
  NButton, 
  NSpace, 
  NDataTable,
  NTag,
  NTooltip
} from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { executionRecordApi, type ExecutionRecord } from '@/services/resourceService'

// Props
const props = defineProps<{
  resourceId?: string
}>()

// 筛选条件
const dateRange = ref<[number, number] | null>(null)
const selectedTaskType = ref<string | null>(null)
const selectedStatus = ref<string | null>(null)

// 任务类型选项
const taskTypeOptions = [
  { label: '自动发现', value: 'discovery' },
  { label: '连接测试', value: 'connectivity_test' },
  { label: '数据采集', value: 'data_collection' },
  { label: '配置备份', value: 'config_backup' },
  { label: '合规检查', value: 'compliance_check' }
]

// 状态选项
const statusOptions = [
  { label: '成功', value: 'success' },
  { label: '失败', value: 'failed' },
  { label: '执行中', value: 'running' },
  { label: '已取消', value: 'cancelled' }
]

// 表格数据
const loading = ref(false)
const executionData = ref<ExecutionRecord[]>([])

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
const createColumns = (): DataTableColumns<ExecutionRecord> => {
  return [
    {
      title: '任务ID',
      key: 'id',
      width: 100
    },
    {
      title: '任务类型',
      key: 'taskType',
      width: 120,
      render(row) {
        const typeMap: Record<string, string> = {
          discovery: '自动发现',
          connectivity_test: '连接测试',
          data_collection: '数据采集',
          config_backup: '配置备份',
          compliance_check: '合规检查'
        }
        
        return typeMap[row.taskType] || row.taskType
      }
    },
    {
      title: '开始时间',
      key: 'startTime',
      width: 160
    },
    {
      title: '结束时间',
      key: 'endTime',
      width: 160
    },
    {
      title: '耗时',
      key: 'duration',
      width: 100
    },
    {
      title: '状态',
      key: 'status',
      width: 100,
      render(row) {
        const statusMap: Record<string, { type: string, text: string }> = {
          success: { type: 'success', text: '成功' },
          failed: { type: 'error', text: '失败' },
          running: { type: 'warning', text: '执行中' },
          cancelled: { type: 'default', text: '已取消' }
        }
        
        const status = statusMap[row.status] || { type: 'default', text: '未知' }
        
        return h(NTag, { type: status.type as any, size: 'small' }, { default: () => status.text })
      }
    },
    {
      title: '结果',
      key: 'result',
      width: 150,
      render(row) {
        if (row.result && row.result.length > 20) {
          return h(NTooltip, {}, {
            trigger: () => h('span', row.result.substring(0, 20) + '...'),
            default: () => row.result
          })
        }
        return row.result
      }
    },
    {
      title: '操作人',
      key: 'operator',
      width: 100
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
    const result = await executionRecordApi.getExecutionRecords({
      page: pagination.page,
      pageSize: pagination.pageSize,
      category: props.resourceId, // 使用category字段传递resourceId
      keyword: selectedTaskType.value || undefined,
      status: selectedStatus.value || undefined
    })
    executionData.value = result.items
    pagination.itemCount = result.total
  } catch (error) {
    console.error('加载执行记录失败:', error)
  } finally {
    loading.value = false
  }
}

// 操作函数
const handleSearch = () => {
  console.log('执行搜索:', {
    dateRange: dateRange.value,
    taskType: selectedTaskType.value,
    status: selectedStatus.value
  })
  pagination.page = 1
  loadData()
}

const handleReset = () => {
  dateRange.value = null
  selectedTaskType.value = null
  selectedStatus.value = null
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
.execution-history-tab {
  padding: 16px;
}

.filter-card {
  margin-bottom: 16px;
}
</style>