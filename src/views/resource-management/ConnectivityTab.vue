<template>
  <div class="connectivity-tab">
    <!-- 连接配置列表 -->
    <n-card title="连接配置">
      <n-button type="primary" @click="handleAddConfig">新增连接配置</n-button>
      
      <n-list style="margin-top: 16px;">
        <n-list-item v-for="config in connectionConfigs" :key="config.id">
          <n-thing>
            <template #header>
              <n-tag :type="getProtocolTagType(config.protocol) as any">
                {{ config.protocol }}:{{ config.port }}
              </n-tag>
            </template>
            <template #description>
              <div style="margin-top: 8px;">
                <div>用户名: {{ config.authData?.username || '-' }}</div>
                <div style="margin-top: 4px;">
                  <n-button size="small" @click="handleEditConfig(config)">编辑</n-button>
                  <n-button size="small" type="error" style="margin-left: 10px;" @click="handleDeleteConfig(config.id)">删除</n-button>
                  <n-button size="small" type="primary" style="margin-left: 10px;" @click="handleTestConfig(config.id)">测试</n-button>
                </div>
              </div>
            </template>
          </n-thing>
        </n-list-item>
      </n-list>
    </n-card>
    
    <!-- 新增/编辑连接配置弹窗 -->
    <n-modal v-model:show="showModal" preset="card" style="width: 600px;" title="连接配置">
      <n-form :model="connectionForm" ref="formRef">
        <n-form-item label="协议类型" path="protocol">
          <n-select 
            v-model:value="connectionForm.protocol" 
            :options="protocolOptions" 
            @update:value="handleProtocolChange"
          />
        </n-form-item>
        
        <n-form-item label="端口" path="port">
          <n-input-number v-model:value="connectionForm.port" :min="1" :max="65535" />
        </n-form-item>
        
        <n-form-item label="用户名" path="authData.username">
          <n-input v-model:value="connectionForm.authData.username" placeholder="请输入用户名" />
        </n-form-item>
        
        <n-form-item label="密码/密钥" path="authData.password">
          <n-input 
            v-model:value="connectionForm.authData.password" 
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
              v-model:value="connectionForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-input-number 
              v-else-if="param.component === 'n-input-number'" 
              v-model:value="connectionForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-select 
              v-else-if="param.component === 'n-select'" 
              v-model:value="connectionForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-checkbox 
              v-else-if="param.component === 'n-checkbox'" 
              v-model:checked="connectionForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
            <n-input 
              v-else 
              v-model:value="connectionForm.extraParams[param.key]"
              v-bind="param.props || {}"
            />
          </n-form-item>
        </div>
        
        <!-- 凭据模板 -->
        <n-form-item label="凭据模板" path="authTemplateId">
          <n-select 
            v-model:value="connectionForm.authTemplateId" 
            :options="authTemplateOptions" 
            placeholder="选择凭据模板"
            clearable
            @update:value="handleAuthTemplateChange"
          />
          <div style="margin-top: 8px; font-size: 12px; color: #999;">
            选中后将自动填充用户名、密码等信息
          </div>
        </n-form-item>
      </n-form>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showModal = false">取消</n-button>
          <n-button type="primary" @click="handleSave">保存</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { 
  NCard, 
  NButton, 
  NList, 
  NListItem, 
  NThing, 
  NTag, 
  NSpace, 
  NModal, 
  NForm, 
  NFormItem, 
  NSelect, 
  NInput, 
  NInputNumber,
  NCheckbox,
  NDivider
} from 'naive-ui'
import type { FormInst } from 'naive-ui'
import { resourceConfigApi, authTemplateApi, type ResourceConfig, type AuthTemplate } from '@/services/resourceService'
import { useRoute } from 'vue-router'

// 使用路由获取资源ID
const route = useRoute()
const resourceId = route.params.id as string

// 连接配置数据
const connectionConfigs = ref<ResourceConfig[]>([])

// 弹窗控制
const showModal = ref(false)
const isEditing = ref(false)
const currentEditId = ref('')

// 表单引用
const formRef = ref<FormInst | null>(null)

// 连接表单
const connectionForm = reactive({
  id: '',
  resourceId: resourceId,
  protocol: 'SSH',
  port: 22,
  authData: {
    username: '',
    password: ''
  },
  extraParams: {} as Record<string, any>,
  authTemplateId: ''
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

// 凭据模板选项
const authTemplateOptions = ref<Array<{label: string, value: string}>>([])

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
    { key: 'timeout', label: '超时时间(秒)', component: 'n-input-number', props: { min: 1, max: 300 } },
    { key: 'ssl_verify', label: 'SSL验证', component: 'n-checkbox', props: {} }
  ],
  Telnet: [
    { key: 'timeout', label: '超时时间(秒)', component: 'n-input-number', props: { min: 1, max: 300 } }
  ]
}

// 计算当前协议的扩展参数
const extraParams = computed(() => {
  return extraParamsConfig[connectionForm.protocol as keyof typeof extraParamsConfig] || []
})

// 协议标签类型映射
const getProtocolTagType = (protocol: string) => {
  const typeMap: Record<string, string> = {
    'SSH': 'success',
    'JDBC': 'warning',
    'HTTP': 'info',
    'SNMP_GET': 'default',
    'SNMP_WALK': 'default',
    'Telnet': 'error'
  }
  return typeMap[protocol] || 'default'
}

// 加载连接配置
const loadConnectionConfigs = async () => {
  try {
    const configs = await resourceConfigApi.getConfigsByResourceId(resourceId)
    connectionConfigs.value = configs
  } catch (error) {
    console.error('加载连接配置失败:', error)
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

// 协议变更处理
const handleProtocolChange = (value: string) => {
  // 重置扩展参数
  connectionForm.extraParams = {}
  
  // 设置默认端口
  const defaultPorts: Record<string, number> = {
    SSH: 22,
    JDBC: 3306,
    HTTP: 80,
    SNMP_GET: 161,
    SNMP_WALK: 161,
    Telnet: 23
  }
  connectionForm.port = defaultPorts[value] || 22
}

// 凭据模板变更处理
const handleAuthTemplateChange = async (value: string) => {
  if (!value) return
  
  try {
    const template = await authTemplateApi.getTemplateById(value)
    // 填充用户名和密码
    connectionForm.authData.username = template.authData?.username || ''
    connectionForm.authData.password = template.authData?.password || ''
    
    // 填充扩展参数
    connectionForm.extraParams = { ...template.extraParams }
  } catch (error) {
    console.error('加载凭据模板详情失败:', error)
  }
}

// 操作函数
const handleAddConfig = () => {
  isEditing.value = false
  currentEditId.value = ''
  // 重置表单，确保resourceId是最新的
  Object.assign(connectionForm, {
    id: '',
    resourceId: resourceId, // 确保使用最新的resourceId
    protocol: 'SSH',
    port: 22,
    authData: {
      username: '',
      password: ''
    },
    extraParams: {},
    authTemplateId: ''
  })
  showModal.value = true
}

const handleEditConfig = (config: ResourceConfig) => {
  isEditing.value = true
  currentEditId.value = config.id
  // 确保extraParams是一个对象
  const extraParams = config.extraParams && typeof config.extraParams === 'object' 
    ? config.extraParams 
    : {}
  Object.assign(connectionForm, {
    ...config,
    extraParams: { ...extraParams }
  })
  showModal.value = true
}

const handleDeleteConfig = async (id: string) => {
  if (confirm('确定要删除该连接配置吗？')) {
    try {
      await resourceConfigApi.deleteConfig(id)
      await loadConnectionConfigs()
    } catch (error) {
      console.error('删除连接配置失败:', error)
    }
  }
}

const handleTestConfig = async (id: string) => {
  try {
    const result = await resourceConfigApi.testConnection(id)
    alert(result ? '连接测试成功' : '连接测试失败')
  } catch (error) {
    console.error('测试连接失败:', error)
    alert('测试连接失败')
  }
}

const handleSave = async (e: Event) => {
  e.preventDefault()
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      try {
        // 确保extraParams是一个对象而不是字符串
        const formData = {
          ...connectionForm,
          extraParams: connectionForm.extraParams && typeof connectionForm.extraParams === 'object' 
            ? connectionForm.extraParams 
            : {}
        }
        
        if (isEditing.value) {
          // 编辑模式
          await resourceConfigApi.updateConfig(formData)
        } else {
          // 新增模式
          await resourceConfigApi.createConfig(formData)
        }
        // 保存成功，关闭弹窗并刷新数据
        showModal.value = false
        await loadConnectionConfigs()
        // 显示成功消息
        alert('连接配置保存成功')
      } catch (error) {
        console.error('保存连接配置失败:', error)
        // 显示错误信息
        const errorMessage = (error as Error).message || '未知错误'
        alert('保存连接配置失败: ' + errorMessage)
        // 不关闭弹窗，让用户可以看到表单内容
      }
    } else {
      console.log('验证失败:', errors)
      alert('表单验证失败，请检查输入内容')
    }
  })
}

onMounted(() => {
  loadConnectionConfigs()
  loadAuthTemplates()
})
</script>

<style scoped>
.connectivity-tab {
  padding: 16px;
}
</style>