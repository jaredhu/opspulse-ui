<template>
  <div class="auth-templates">
    <!-- 新增凭据模版按钮 -->
    <n-card title="凭据模版管理">
      <n-button type="primary" @click="handleAddTemplate">新增凭据模版</n-button>
      
      <!-- 凭据模版列表 -->
      <n-data-table
        :columns="columns"
        :data="authTemplates"
        :pagination="pagination"
        :loading="loading"
        striped
        style="margin-top: 16px;"
      />
    </n-card>
    
    <!-- 新增/编辑凭据模版弹窗 -->
    <n-modal v-model:show="showModal" preset="card" style="width: 600px;" title="凭据模版">
      <n-form :model="templateForm" :rules="templateRules" ref="formRef">
        <n-form-item label="模版名称" path="name">
          <n-input v-model:value="templateForm.name" placeholder="请输入模版名称" />
        </n-form-item>
        
        <n-form-item label="协议类型" path="protocol">
          <n-select 
            v-model:value="templateForm.protocol" 
            :options="protocolOptions" 
            @update:value="handleProtocolChange"
          />
        </n-form-item>
        
        <n-form-item label="用户名" path="authData.username">
          <n-input v-model:value="templateForm.authData.username" placeholder="请输入用户名" />
        </n-form-item>
        
        <n-form-item label="密码/密钥" path="authData.password">
          <n-input 
            v-model:value="templateForm.authData.password" 
            type="password"
            show-password-on="click"
            placeholder="请输入密码或密钥"
          />
        </n-form-item>
        
        <!-- 扩展参数 -->
        <div v-if="extraParams.length > 0">
          <n-divider title-placement="left">扩展参数</n-divider>
          <n-form-item 
            v-for="param in extraParams" 
            :key="param.key" 
            :label="param.label" 
            :path="`extraParams.${param.key}`"
          >
            <!-- 根据组件类型渲染不同的输入组件 -->
            <n-input 
              v-if="param.component === 'n-input'" 
              v-model:value="templateForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-input-number 
              v-else-if="param.component === 'n-input-number'" 
              v-model:value="templateForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-select 
              v-else-if="param.component === 'n-select'" 
              v-model:value="templateForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-checkbox 
              v-else-if="param.component === 'n-checkbox'" 
              v-model:checked="templateForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-input 
              v-else 
              v-model:value="templateForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
          </n-form-item>
        </div>
        
        <n-form-item label="系统模板" path="systemTemplate">
          <n-switch v-model:value="templateForm.systemTemplate" />
          <span style="margin-left: 10px; font-size: 12px; color: #999;">
            系统模板为全局共享，仅系统管理员可创建/编辑
          </span>
        </n-form-item>
      </n-form>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showModal = false">取消</n-button>
          <n-button type="primary" @click="handleSaveTemplate">保存</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h, onMounted } from 'vue'
import { 
  NCard, 
  NButton, 
  NDataTable,
  NModal, 
  NForm, 
  NFormItem, 
  NInput, 
  NInputNumber,
  NSelect,
  NCheckbox,
  NDivider,
  NSwitch,
  NTag
} from 'naive-ui'
import type { DataTableColumns, FormInst } from 'naive-ui'
import { authTemplateApi, type AuthTemplate } from '@/services/resourceService'

// 表格数据
const loading = ref(false)
const authTemplates = ref<AuthTemplate[]>([])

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

// 弹窗控制
const showModal = ref(false)
const isEditing = ref(false)
const currentEditId = ref('')

// 表单引用
const formRef = ref<FormInst | null>(null)

// 模版表单
const templateForm = reactive({
  id: '',
  name: '',
  protocol: 'SSH',
  authData: {
    username: '',
    password: ''
  },
  extraParams: {} as Record<string, any>,
  systemTemplate: false
})

// 协议选项
const protocolOptions = [
  { label: 'SSH', value: 'SSH' },
  { label: 'JDBC', value: 'JDBC' },
  { label: 'HTTP', value: 'HTTP' },
  { label: 'SNMP_GET', value: 'SNMP_GET' },
  { label: 'SNMP_WALK', value: 'SNMP_WALK' },
  { label: 'Telnet', value: 'Telnet' }
]

// 扩展参数配置
const extraParamsConfig = {
  SSH: [
    { key: 'sudo_password', label: 'Sudo密码', component: 'n-input', props: { type: 'password' } },
    { key: 'timeout', label: '超时时间(秒)', component: 'n-input-number', props: { min: 1, max: 300 } }
  ],
  JDBC: [
    { key: 'driver_class', label: '驱动类', component: 'n-input', props: {} },
    { key: 'db_name', label: '数据库名', component: 'n-input', props: {} }
  ],
  SNMP_GET: [
    { key: 'community', label: 'Community', component: 'n-input', props: {} },
    { key: 'version', label: '版本', component: 'n-select', props: { 
        options: [
          { label: 'v1', value: 'v1' },
          { label: 'v2c', value: 'v2c' },
          { label: 'v3', value: 'v3' }
        ]
      } 
    }
  ],
  SNMP_WALK: [
    { key: 'community', label: 'Community', component: 'n-input', props: {} },
    { key: 'version', label: '版本', component: 'n-select', props: { 
        options: [
          { label: 'v1', value: 'v1' },
          { label: 'v2c', value: 'v2c' },
          { label: 'v3', value: 'v3' }
        ]
      } 
    }
  ],
  HTTP: [
    { key: 'base_auth', label: '基础认证', component: 'n-checkbox', props: {} }
  ]
}

// 计算属性：当前协议的扩展参数
const extraParams = computed(() => {
  return extraParamsConfig[templateForm.protocol as keyof typeof extraParamsConfig] || []
})

// 表单验证规则
const templateRules = {
  name: {
    required: true,
    message: '请输入模版名称',
    trigger: 'blur'
  },
  protocol: {
    required: true,
    message: '请选择协议类型',
    trigger: 'blur'
  },
  'authData.username': {
    required: true,
    message: '请输入用户名',
    trigger: 'blur'
  },
  'authData.password': {
    required: true,
    message: '请输入密码或密钥',
    trigger: 'blur'
  }
}

// 表格列定义
const createColumns = (): DataTableColumns<AuthTemplate> => {
  return [
    {
      title: '模版名称',
      key: 'name',
      width: 150
    },
    {
      title: '协议类型',
      key: 'protocol',
      width: 100
    },
    {
      title: '用户名',
      key: 'authData',
      width: 150,
      render(row) {
        return row.authData?.username || '-'
      }
    },
    {
      title: '系统模板',
      key: 'systemTemplate',
      width: 100,
      render(row) {
        return row.systemTemplate ? 
          h(NTag, { type: 'success', size: 'small' }, { default: () => '是' }) : 
          h(NTag, { type: 'default', size: 'small' }, { default: () => '否' })
      }
    },
    {
      title: '操作',
      key: 'actions',
      width: 200,
      render(row) {
        return h('div', [
          h(NButton, {
            size: 'small',
            onClick: () => handleEditTemplate(row)
          }, { default: () => '编辑' }),
          h(NButton, {
            size: 'small',
            type: 'error',
            onClick: () => handleDeleteTemplate(row.id),
            style: { marginLeft: '10px' }
          }, { default: () => '删除' }),
          h(NButton, {
            size: 'small',
            type: 'primary',
            onClick: () => handleTestTemplate(row.id),
            style: { marginLeft: '10px' }
          }, { default: () => '测试' })
        ])
      }
    }
  ]
}

const columns = createColumns()

// 协议变更处理
const handleProtocolChange = (value: string) => {
  // 重置扩展参数
  templateForm.extraParams = {}
}

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    const result = await authTemplateApi.getTemplateList({
      page: pagination.page,
      pageSize: pagination.pageSize
    })
    authTemplates.value = result.items
    pagination.itemCount = result.total
  } catch (error) {
    console.error('加载凭据模板失败:', error)
  } finally {
    loading.value = false
  }
}

// 操作函数
const handleAddTemplate = () => {
  isEditing.value = false
  currentEditId.value = ''
  // 重置表单
  Object.assign(templateForm, {
    id: '',
    name: '',
    protocol: 'SSH',
    authData: {
      username: '',
      password: ''
    },
    extraParams: {},
    systemTemplate: false
  })
  showModal.value = true
}

const handleEditTemplate = (template: AuthTemplate) => {
  isEditing.value = true
  currentEditId.value = template.id
  // 确保extraParams是一个对象
  const extraParams = template.extraParams && typeof template.extraParams === 'object' 
    ? template.extraParams 
    : {}
  Object.assign(templateForm, {
    ...template,
    extraParams: { ...extraParams }
  })
  showModal.value = true
}

const handleDeleteTemplate = async (id: string) => {
  if (confirm('确定要删除该凭据模板吗？')) {
    try {
      await authTemplateApi.deleteTemplate(id)
      await loadData()
    } catch (error) {
      console.error('删除凭据模板失败:', error)
    }
  }
}

const handleTestTemplate = async (id: string) => {
  try {
    // 这里应该调用实际的测试接口
    alert('凭据模板测试功能待实现')
  } catch (error) {
    console.error('测试凭据模版失败:', error)
    alert('测试凭据模版失败')
  }
}

const handleSaveTemplate = async (e: Event) => {
  e.preventDefault()
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      try {
        // 确保extraParams是一个对象而不是字符串
        const formData = {
          ...templateForm,
          extraParams: templateForm.extraParams && typeof templateForm.extraParams === 'object' 
            ? templateForm.extraParams 
            : {}
        }
        
        if (isEditing.value) {
          // 编辑模式
          await authTemplateApi.saveTemplate(formData)
        } else {
          // 新增模式
          await authTemplateApi.saveTemplate(formData)
        }
        // 保存成功，关闭弹窗并刷新数据
        showModal.value = false
        await loadData()
        // 显示成功消息
        alert('凭据模板保存成功')
      } catch (error) {
        console.error('保存凭据模板失败:', error)
        // 显示错误信息
        const errorMessage = (error as Error).message || '未知错误'
        alert('保存凭据模板失败: ' + errorMessage)
        // 不关闭弹窗，让用户可以看到表单内容
      }
    } else {
      console.log('验证失败:', errors)
      alert('表单验证失败，请检查输入内容')
    }
  })
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.auth-templates {
  padding: 16px;
}
</style>