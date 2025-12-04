<template>
  <div class="tag-value-management">
    <n-card title="标签值管理">
      <n-layout has-sider>
        <!-- 左侧分类导航树 -->
        <n-layout-sider
          bordered
          :width="240"
          :collapsed-width="64"
          collapse-mode="width"
          :collapsed="collapsed"
          show-trigger
          @collapse="collapsed = true"
          @expand="collapsed = false"
        >
          <div class="category-tree-header">
            <n-button text @click="handleCreateCategoryFromTree">
              <!-- 使用本地图标 -->
              <!--
              <template #icon>
                <n-icon>
                  <Add />
                </n-icon>
              </template>
              -->
              新增分类
            </n-button>
          </div>
          <n-tree
            :data="categoryTreeData"
            :selected-keys="selectedCategoryKeys"
            selectable
            @update:selected-keys="handleCategorySelect"
          />
        </n-layout-sider>

        <!-- 右侧标签值列表 -->
        <n-layout>
          <n-layout-content>
            <!-- 工具栏 -->
            <div class="toolbar">
              <n-button 
                type="primary" 
                :disabled="!selectedCategoryId" 
                @click="handleCreateTagValue"
              >
                <!-- 使用本地图标 -->
                <!--
                <template #icon>
                  <n-icon>
                    <Add />
                  </n-icon>
                </template>
                -->
                新增标签
              </n-button>
              <n-input 
                v-model:value="searchKeyword" 
                placeholder="搜索名称或Value" 
                style="width: 200px; margin-left: 16px;"
              >
                <!-- 使用本地图标 -->
                <!--
                <template #prefix>
                  <n-icon>
                    <Search />
                  </n-icon>
                </template>
                -->
              </n-input>
            </div>

            <!-- 标签值表格 -->
            <n-data-table
              :columns="tagValueColumns"
              :data="filteredTagValueList"
              :loading="loading"
              :pagination="pagination"
              remote
              @update:page="handlePageChange"
            />
          </n-layout-content>
        </n-layout>
      </n-layout>

      <!-- 新建/编辑标签值弹窗 -->
      <n-modal v-model:show="showTagValueModal" preset="card" style="width: 600px" title="标签值">
        <n-form
          ref="tagValueFormRef"
          :model="tagValueFormData"
          :rules="tagValueFormRules"
          label-placement="left"
          label-width="120"
        >
          <n-form-item label="显示名" path="name">
            <n-input v-model:value="tagValueFormData.name" placeholder="请输入显示名，如 北京亦庄" />
          </n-form-item>
          <n-form-item label="逻辑值" path="value">
            <n-input v-model:value="tagValueFormData.value" placeholder="请输入逻辑值，如 BJ_YZ" />
          </n-form-item>
          <n-form-item label="颜色" path="color">
            <n-color-picker v-model:value="tagValueFormData.color" :show-alpha="false" />
          </n-form-item>
          <n-form-item label="描述" path="description">
            <n-input
              v-model:value="tagValueFormData.description"
              type="textarea"
              placeholder="请输入描述"
            />
          </n-form-item>
        </n-form>
        <template #footer>
          <n-space justify="end">
            <n-button @click="showTagValueModal = false">取消</n-button>
            <n-button type="primary" :loading="saving" @click="handleSaveTagValue">保存</n-button>
          </n-space>
        </template>
      </n-modal>

      <!-- 引用详情抽屉 -->
      <n-drawer v-model:show="showReferenceDrawer" :width="500">
        <n-drawer-content :title="`引用详情: ${currentTagValue?.name}`" closable>
          <n-tabs type="line" animated>
            <n-tab-pane name="resource" tab="关联资源">
              <n-empty description="暂无关联资源" v-if="referenceData.resources.length === 0" />
              <n-list v-else>
                <n-list-item v-for="resource in referenceData.resources" :key="resource.id">
                  <n-thing :title="resource.name" :description="resource.ip" />
                </n-list-item>
              </n-list>
            </n-tab-pane>
            <n-tab-pane name="strategy" tab="关联策略">
              <n-empty description="暂无关联策略" v-if="referenceData.strategies.length === 0" />
              <n-list v-else>
                <n-list-item v-for="strategy in referenceData.strategies" :key="strategy.id">
                  <n-thing :title="strategy.name" :description="strategy.action" />
                </n-list-item>
              </n-list>
            </n-tab-pane>
            <n-tab-pane name="task" tab="关联任务">
              <n-empty description="暂无关联任务" v-if="referenceData.tasks.length === 0" />
              <n-list v-else>
                <n-list-item v-for="task in referenceData.tasks" :key="task.id">
                  <n-thing :title="task.name" :description="task.schedule" />
                </n-list-item>
              </n-list>
            </n-tab-pane>
          </n-tabs>
        </n-drawer-content>
      </n-drawer>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, h } from 'vue'
import { 
  NButton, 
  NCard, 
  NLayout, 
  NLayoutSider, 
  NLayoutContent, 
  NTree, 
  NDataTable, 
  NModal, 
  NDrawer, 
  NDrawerContent, 
  NTabs, 
  NTabPane, 
  NForm, 
  NFormItem, 
  NInput, 
  NColorPicker, 
  NSpace, 
  NIcon, 
  NEmpty, 
  NList, 
  NListItem, 
  NThing,
  useMessage
} from 'naive-ui'
// import { Add, Search } from '@iconify/vue'  // 禁用远程图标加载
import type { TagCategory, TagValue } from '@/services/tagService'
import { tagCategoryApi, tagValueApi } from '@/services/tagService'

// 消息提示
const message = useMessage()

// 数据状态
const loading = ref(false)
const saving = ref(false)
const categoryList = ref<TagCategory[]>([])
const tagValueList = ref<TagValue[]>([])
const selectedCategoryKeys = ref<string[]>([])
const showTagValueModal = ref(false)
const showReferenceDrawer = ref(false)
const collapsed = ref(false)

// 表单相关
const tagValueFormRef = ref()
const tagValueFormData = ref<TagValue>({
  name: '',
  value: '',
  color: ''
})

// 表单验证规则
const tagValueFormRules = {
  name: {
    required: true,
    message: '请输入显示名',
    trigger: ['input', 'blur']
  },
  value: {
    required: true,
    message: '请输入逻辑值',
    trigger: ['input', 'blur']
  }
}

// 搜索关键字
const searchKeyword = ref('')

// 分页配置
const pagination = ref({
  page: 1,
  pageSize: 10,
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [10, 20, 50]
})

// 当前选中的分类ID
const selectedCategoryId = computed(() => {
  return selectedCategoryKeys.value.length > 0 ? selectedCategoryKeys.value[0] : null
})

// 当前选中的标签值（用于引用详情）
const currentTagValue = ref<TagValue | null>(null)

// 引用数据
const referenceData = ref({
  resources: [
    { id: '1', name: '服务器001', ip: '192.168.1.101' },
    { id: '2', name: '服务器002', ip: '192.168.1.102' }
  ],
  strategies: [
    { id: '1', name: '重启服务策略', action: '重启服务' }
  ],
  tasks: [
    { id: '1', name: '夜间巡检任务', schedule: '每天 23:00' }
  ]
})

// 过滤后的标签值列表
const filteredTagValueList = computed(() => {
  if (!searchKeyword.value) {
    return tagValueList.value
  }
  
  const keyword = searchKeyword.value.toLowerCase()
  return tagValueList.value.filter(item => 
    item.name.toLowerCase().includes(keyword) || 
    item.value.toLowerCase().includes(keyword)
  )
})

// 分类树数据
const categoryTreeData = computed(() => {
  return categoryList.value.map(category => ({
    key: category.id,
    label: category.name
  }))
})

// 标签值表格列配置
const tagValueColumns = [
  {
    title: '显示名',
    key: 'name',
    width: 150
  },
  {
    title: '逻辑值',
    key: 'value',
    width: 150
  },
  {
    title: '颜色',
    key: 'color',
    width: 100,
    render: (row: TagValue) => {
      return h('div', {
        style: {
          width: '20px',
          height: '20px',
          backgroundColor: row.color || '#ccc',
          borderRadius: '4px'
        }
      })
    }
  },
  {
    title: '引用计数',
    key: 'referenceCount',
    width: 150,
    render: (row: TagValue) => {
      return h(NSpace, { size: 'small' }, {
        default: () => [
          h(NButton, {
            text: true,
            size: 'tiny',
            onClick: () => showReferenceDetail(row)
          }, { default: () => `资源(5)` }),
          h(NButton, {
            text: true,
            size: 'tiny',
            onClick: () => showReferenceDetail(row)
          }, { default: () => `策略(2)` }),
          h(NButton, {
            text: true,
            size: 'tiny',
            onClick: () => showReferenceDetail(row)
          }, { default: () => `脚本(1)` })
        ]
      })
    }
  },
  {
    title: '操作',
    key: 'actions',
    width: 150,
    fixed: 'right' as const,
    render: (row: TagValue) => {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, {
            size: 'small',
            onClick: () => handleEditTagValue(row)
          }, { default: () => '编辑' }),
          h(NButton, {
            size: 'small',
            type: 'error',
            onClick: () => handleDeleteTagValue(row)
          }, { default: () => '删除' })
        ]
      })
    }
  }
]

// 获取标签分类列表
const loadCategoryList = async () => {
  try {
    const categories = await tagCategoryApi.getAllTagCategories()
    categoryList.value = categories
    
    // 默认选中第一个分类
    if (categories.length > 0 && selectedCategoryKeys.value.length === 0) {
      selectedCategoryKeys.value = [categories[0].id!]
      loadTagValueList(categories[0].id!)
    }
  } catch (error) {
    message.error('获取标签分类列表失败')
    console.error(error)
  }
}

// 获取标签值列表
const loadTagValueList = async (categoryId: string) => {
  try {
    loading.value = true
    const values = await tagValueApi.getTagValuesByCategoryId(categoryId)
    tagValueList.value = values
    pagination.value.itemCount = values.length
  } catch (error) {
    message.error('获取标签值列表失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 处理分类选择
const handleCategorySelect = (keys: string[]) => {
  selectedCategoryKeys.value = keys
  if (keys.length > 0) {
    loadTagValueList(keys[0])
  }
}

// 处理新建分类（从树形结构）
const handleCreateCategoryFromTree = () => {
  // 这里可以打开新建分类的弹窗
  message.info('请到标签分类管理页面创建新分类')
}

// 处理新建标签值
const handleCreateTagValue = () => {
  if (!selectedCategoryId.value) {
    message.warning('请先选择一个分类')
    return
  }
  
  tagValueFormData.value = {
    name: '',
    value: '',
    color: ''
  }
  showTagValueModal.value = true
}

// 处理编辑标签值
const handleEditTagValue = (tagValue: TagValue) => {
  tagValueFormData.value = { ...tagValue }
  showTagValueModal.value = true
}

// 处理删除标签值
const handleDeleteTagValue = async (tagValue: TagValue) => {
  // 检查引用计数
  // TODO: 实际项目中需要从后端获取真实的引用计数
  const referenceCount = 8 // 模拟引用计数
  
  if (referenceCount > 0) {
    message.error(`无法删除标签 [${tagValue.name}]，因为它正在被 ${referenceCount} 个资源使用。请先解除关联。`)
    return
  }
  
  try {
    await tagValueApi.deleteTagValue(tagValue.id!)
    message.success('删除成功')
    if (selectedCategoryId.value) {
      loadTagValueList(selectedCategoryId.value)
    }
  } catch (error) {
    message.error('删除失败')
    console.error(error)
  }
}

// 处理保存标签值
const handleSaveTagValue = async () => {
  if (!selectedCategoryId.value) {
    message.warning('请先选择一个分类')
    return
  }
  
  try {
    await tagValueFormRef.value?.validate()
    
    saving.value = true
    if (tagValueFormData.value.id) {
      // 更新
      await tagValueApi.updateTagValue(
        tagValueFormData.value.id, 
        tagValueFormData.value
      )
      message.success('更新成功')
    } else {
      // 创建
      await tagValueApi.createTagValue(
        selectedCategoryId.value,
        tagValueFormData.value
      )
      message.success('创建成功')
    }
    
    showTagValueModal.value = false
    if (selectedCategoryId.value) {
      loadTagValueList(selectedCategoryId.value)
    }
  } catch (error) {
    message.error(tagValueFormData.value.id ? '更新失败' : '创建失败')
    console.error(error)
  } finally {
    saving.value = false
  }
}

// 显示引用详情
const showReferenceDetail = (tagValue: TagValue) => {
  currentTagValue.value = tagValue
  showReferenceDrawer.value = true
}

// 处理分页变化
const handlePageChange = (page: number) => {
  pagination.value.page = page
}

// 组件挂载时加载数据
onMounted(() => {
  loadCategoryList()
})
</script>

<style scoped>
.tag-value-management {
  padding: 16px;
}

.category-tree-header {
  padding: 12px;
  border-bottom: 1px solid var(--n-border-color);
}

.toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}
</style>