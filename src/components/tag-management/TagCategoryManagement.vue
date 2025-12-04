<template>
  <div class="tag-category-management">
    <n-card title="标签分类管理">
      <!-- 工具栏 -->
      <div class="toolbar">
        <n-button type="primary" @click="handleCreateCategory">
          <!-- 使用本地图标 -->
          <!--
          <template #icon>
            <n-icon>
              <Add />
            </n-icon>
          </template>
          -->
          新建分类
        </n-button>
      </div>

      <!-- 标签分类表格 -->
      <n-data-table
        :columns="categoryColumns"
        :data="categoryList"
        :loading="loading"
        :pagination="pagination"
        remote
        @update:page="handlePageChange"
      />

      <!-- 新建/编辑标签分类弹窗 -->
      <n-modal v-model:show="showCategoryModal" preset="card" style="width: 600px" title="标签分类">
        <n-form
          ref="categoryFormRef"
          :model="categoryFormData"
          :rules="categoryFormRules"
          label-placement="left"
          label-width="120"
        >
          <n-form-item label="分类名称" path="name">
            <n-input v-model:value="categoryFormData.name" placeholder="请输入分类名称" />
          </n-form-item>
          <n-form-item label="编码" path="code">
            <n-input v-model:value="categoryFormData.code" placeholder="请输入编码，如 region" />
          </n-form-item>
          <n-form-item label="互斥开关" path="exclusive">
            <n-switch v-model:value="categoryFormData.exclusive">
              <template #checked>
                开启
              </template>
              <template #unchecked>
                关闭
              </template>
            </n-switch>
            <span class="exclusive-tip">开启后，资源在该分类下打标时将互斥（打新标签会自动移除旧标签）。</span>
          </n-form-item>
          <n-form-item label="默认颜色" path="color">
            <n-color-picker v-model:value="categoryFormData.color" :show-alpha="false" />
          </n-form-item>
          <n-form-item label="描述" path="description">
            <n-input
              v-model:value="categoryFormData.description"
              type="textarea"
              placeholder="请输入描述"
            />
          </n-form-item>
        </n-form>
        <template #footer>
          <n-space justify="end">
            <n-button @click="showCategoryModal = false">取消</n-button>
            <n-button type="primary" :loading="saving" @click="handleSaveCategory">保存</n-button>
          </n-space>
        </template>
      </n-modal>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import { 
  NButton, 
  NCard, 
  NDataTable, 
  NModal, 
  NForm, 
  NFormItem, 
  NInput, 
  NSwitch, 
  NColorPicker, 
  NSpace, 
  NIcon,
  useMessage
} from 'naive-ui'
// import { Add } from '@iconify/vue'  // 禁用远程图标加载
import type { TagCategory } from '@/services/tagService'
import { tagCategoryApi } from '@/services/tagService'

// 消息提示
const message = useMessage()

// 数据状态
const loading = ref(false)
const saving = ref(false)
const categoryList = ref<TagCategory[]>([])
const showCategoryModal = ref(false)

// 表单相关
const categoryFormRef = ref()
const categoryFormData = ref<TagCategory>({
  name: '',
  code: '',
  exclusive: false,
  color: '#18a058'
})

// 表单验证规则
const categoryFormRules = {
  name: {
    required: true,
    message: '请输入分类名称',
    trigger: ['input', 'blur']
  },
  code: {
    required: true,
    message: '请输入编码',
    trigger: ['input', 'blur']
  }
}

// 分页配置
const pagination = ref({
  page: 1,
  pageSize: 10,
  itemCount: 0,
  showSizePicker: true,
  pageSizes: [10, 20, 50]
})

// 表格列配置
const categoryColumns = [
  {
    title: '分类名称',
    key: 'name',
    width: 150
  },
  {
    title: '编码',
    key: 'code',
    width: 150
  },
  {
    title: '互斥性',
    key: 'exclusive',
    width: 100,
    render: (row: TagCategory) => {
      return row.exclusive ? '开启(单选)' : '关闭(多选)'
    }
  },
  {
    title: '包含值数量',
    key: 'valueCount',
    width: 120,
    render: () => {
      return '0' // TODO: 需要从后端获取实际数量
    }
  },
  {
    title: '预设颜色',
    key: 'color',
    width: 100,
    render: (row: TagCategory) => {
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
    title: '操作',
    key: 'actions',
    width: 150,
    fixed: 'right' as const,
    render: (row: TagCategory) => {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, {
            size: 'small',
            onClick: () => handleEditCategory(row)
          }, { default: () => '编辑' }),
          h(NButton, {
            size: 'small',
            type: 'error',
            onClick: () => handleDeleteCategory(row)
          }, { default: () => '删除' })
        ]
      })
    }
  }
]

// 获取标签分类列表
const loadCategoryList = async () => {
  try {
    loading.value = true
    const categories = await tagCategoryApi.getAllTagCategories()
    categoryList.value = categories
    pagination.value.itemCount = categories.length
  } catch (error) {
    message.error('获取标签分类列表失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 处理新建分类
const handleCreateCategory = () => {
  categoryFormData.value = {
    name: '',
    code: '',
    exclusive: false,
    color: '#18a058'
  }
  showCategoryModal.value = true
}

// 处理编辑分类
const handleEditCategory = (category: TagCategory) => {
  categoryFormData.value = { ...category }
  showCategoryModal.value = true
}

// 处理删除分类
const handleDeleteCategory = async (category: TagCategory) => {
  try {
    await tagCategoryApi.deleteTagCategory(category.id!)
    message.success('删除成功')
    loadCategoryList()
  } catch (error) {
    message.error('删除失败')
    console.error(error)
  }
}

// 处理保存分类
const handleSaveCategory = async () => {
  try {
    await categoryFormRef.value?.validate()
    
    saving.value = true
    if (categoryFormData.value.id) {
      // 更新
      await tagCategoryApi.updateTagCategory(
        categoryFormData.value.id, 
        categoryFormData.value
      )
      message.success('更新成功')
    } else {
      // 创建
      await tagCategoryApi.createTagCategory(categoryFormData.value)
      message.success('创建成功')
    }
    
    showCategoryModal.value = false
    loadCategoryList()
  } catch (error) {
    message.error(categoryFormData.value.id ? '更新失败' : '创建失败')
    console.error(error)
  } finally {
    saving.value = false
  }
}

// 处理分页变化
const handlePageChange = (page: number) => {
  pagination.value.page = page
  loadCategoryList()
}

// 组件挂载时加载数据
onMounted(() => {
  loadCategoryList()
})
</script>

<style scoped>
.tag-category-management {
  padding: 16px;
}

.toolbar {
  margin-bottom: 16px;
}

.exclusive-tip {
  margin-left: 12px;
  font-size: 12px;
  color: #999;
}
</style>