<template>
  <div class="mapping-config">
    <!-- 映射规则配置 -->
    <n-card title="映射规则">
      <n-button type="primary" @click="handleAddRule">新增映射规则</n-button>
      
      <n-data-table
        :columns="columns"
        :data="mappingRules"
        :pagination="false"
        style="margin-top: 16px;"
      />
    </n-card>
    
    <!-- 新增/编辑映射规则弹窗 -->
    <n-modal v-model:show="showModal" preset="card" style="width: 600px;" title="映射规则">
      <n-form :model="ruleForm" :rules="ruleRules" ref="formRef">
        <n-form-item label="方案编码" path="schemeCode">
          <n-select 
            v-model:value="ruleForm.schemeCode" 
            :options="schemeOptions" 
            placeholder="请选择方案编码" 
            @update:value="handleSchemeChange"
          />
        </n-form-item>
        
        <n-form-item label="模型编码" path="modelCode">
          <n-select 
            v-model:value="ruleForm.modelCode" 
            :options="modelOptions" 
            placeholder="请选择模型编码" 
            :disabled="!ruleForm.schemeCode"
          />
        </n-form-item>
        
        <n-form-item label="目标分类" path="mapToCategory">
          <n-select 
            v-model:value="ruleForm.mapToCategory" 
            :options="dynamicCategoryOptions" 
            placeholder="请选择目标分类"
          />
        </n-form-item>
        
        <n-form-item label="字段映射" path="fieldMapping">
          <n-dynamic-input 
            v-model:value="fieldMappingArray"
            placeholder="添加字段映射"
            :on-create="() => ({ key: '', value: '' })"
          >
            <template #default="{ value }">
              <div style="display: flex; align-items: center; width: 100%;">
                <n-input 
                  v-model:value="value.key" 
                  placeholder="CMDB字段名" 
                  style="margin-right: 10px; flex: 1;"
                />
                <n-input 
                  v-model:value="value.value" 
                  placeholder="目标字段名" 
                  style="flex: 1;"
                />
              </div>
            </template>
          </n-dynamic-input>
        </n-form-item>
        
        <n-form-item label="同步过滤条件" path="syncFilter">
          <n-input 
            v-model:value="ruleForm.syncFilter" 
            type="textarea" 
            placeholder="请输入同步过滤条件，如: status = 'running'"
          />
        </n-form-item>
        
        <!-- 默认连接配置 -->
        <n-form-item label="默认连接配置" path="defaultConnectionConfig">
          <n-dynamic-input 
            v-model:value="defaultConnectionConfigArray"
            placeholder="添加默认连接配置"
            :on-create="() => ({ protocol: '', port: null })"
          >
            <template #default="{ value }">
              <div style="display: flex; align-items: center; width: 100%;">
                <n-select 
                  v-model:value="value.protocol" 
                  :options="protocolOptions"
                  placeholder="协议类型"
                  style="margin-right: 10px; flex: 1;"
                />
                <n-input-number
                  v-model:value="value.port"
                  placeholder="端口号"
                  style="flex: 1;"
                  :min="1"
                  :max="65535"
                />
              </div>
            </template>
          </n-dynamic-input>
          <div style="margin-top: 8px; font-size: 12px; color: #999;">
            说明：资源首次同步后，自动创建"建议连接配置"，用户只需补全凭据即可
          </div>
        </n-form-item>
        
        <n-form-item label="是否启用" path="active">
          <n-switch v-model:value="ruleForm.active" />
        </n-form-item>
      </n-form>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showModal = false">取消</n-button>
          <n-button type="primary" @click="handleSaveRule">保存</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, h } from 'vue'
import { 
  NCard, 
  NButton, 
  NDataTable,
  NModal, 
  NForm, 
  NFormItem, 
  NSelect, 
  NInput, 
  NInputNumber,
  NDynamicInput,
  NSwitch,
  NDivider,
  NSpace,
  type FormInst,
  type FormRules,
  type DataTableColumns
} from 'naive-ui'
import { cmdbMappingConfigApi, cmdbConfigApi, type CmdbMappingConfig } from '@/services/resourceService'

// 方案选项
const schemeOptions = ref<Array<{label: string, value: string}>>([])

// 模型选项
const modelOptions = ref<Array<{label: string, value: string}>>([])

// 分类选项配置 - 按方案区分
const categoryOptionsByScheme: Record<string, Array<{label: string, value: string}>> = {
  // IP工作台方案通常包含的资源类型
  'IP_WORKBENCH': [
    { label: '网络设施', value: 'NETWORK' },
    { label: '计算主机', value: 'HOST' },
    { label: '数据库', value: 'DB' },
    { label: '中间件', value: 'MW' }
  ],
  // IT网管方案
  'IT_NMS': [
    { label: '网络设施', value: 'NETWORK' },
    { label: '计算主机', value: 'HOST' },
    { label: '数据库', value: 'DB' }
  ],
  // 核心网工作台方案
  'CORE_NET_WORKBENCH': [
    { label: '网络设施', value: 'NETWORK' },
    { label: '计算主机', value: 'HOST' },
    { label: '数据库', value: 'DB' }
  ],
  // 服务器管理方案
  'SERVER_MANAGEMENT': [
    { label: '计算主机', value: 'HOST' },
    { label: '数据库', value: 'DB' },
    { label: '中间件', value: 'MW' }
  ],
  // 数据库管理方案
  'DATABASE_MANAGEMENT': [
    { label: '数据库', value: 'DB' }
  ],
  // 默认选项（包含所有类型）
  'DEFAULT': [
    { label: '网络设施', value: 'NETWORK' },
    { label: '计算主机', value: 'HOST' },
    { label: '数据库', value: 'DB' },
    { label: '中间件', value: 'MW' },
    { label: '应用实例', value: 'APP' },
    { label: '容器/Pod', value: 'CONTAINER' }
  ]
}

// 动态分类选项
const dynamicCategoryOptions = computed(() => {
  const schemeCode = ruleForm.schemeCode
  if (schemeCode && categoryOptionsByScheme[schemeCode]) {
    return categoryOptionsByScheme[schemeCode]
  }
  return categoryOptionsByScheme['DEFAULT']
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

// 映射规则数据
const mappingRules = ref<CmdbMappingConfig[]>([])

// 弹窗控制
const showModal = ref(false)
const isEditing = ref(false)
const currentEditId = ref('')

// 表单引用
const formRef = ref<FormInst | null>(null)

// 规则表单
const ruleForm = reactive({
  id: '',
  schemeCode: '',
  modelCode: '',
  mapToCategory: '',
  fieldMapping: {} as Record<string, any>,
  syncFilter: '',
  defaultConnectionConfig: {} as Record<string, any>,
  active: true
})

// 表单验证规则
const ruleRules: FormRules = {
  schemeCode: {
    required: true,
    message: '请选择方案编码',
    trigger: 'blur'
  },
  modelCode: {
    required: true,
    message: '请选择模型编码',
    trigger: 'blur'
  },
  mapToCategory: {
    required: true,
    message: '请选择目标分类',
    trigger: 'blur'
  }
}

// 字段映射数组形式，用于动态输入组件
const fieldMappingArray = ref<Array<{key: string, value: string}>>([
  { key: '', value: '' }
])

// 默认连接配置数组形式
const defaultConnectionConfigArray = ref<Array<{protocol: string, port: number | null}>>([
  { protocol: '', port: null }
])

// 将字段映射对象转换为数组形式
const updateFieldMappingArray = () => {
  const entries = Object.entries(ruleForm.fieldMapping);
  if (entries.length > 0) {
    fieldMappingArray.value = entries.map(([key, value]) => ({
      key,
      value: value as string
    }));
  } else {
    // 如果没有字段映射，添加一个空的默认项
    fieldMappingArray.value = [{ key: '', value: '' }];
  }
}

// 将默认连接配置对象转换为数组形式
const updateDefaultConnectionConfigArray = () => {
  const entries = Object.entries(ruleForm.defaultConnectionConfig);
  if (entries.length > 0) {
    defaultConnectionConfigArray.value = entries.map(([protocol, port]) => ({
      protocol,
      port: port ? Number(port) : null
    }));
  } else {
    // 如果没有默认连接配置，添加一个空的默认项
    defaultConnectionConfigArray.value = [{ protocol: '', port: null }];
  }
}

// 将字段映射数组转换为对象形式
const updateFieldMappingObject = () => {
  ruleForm.fieldMapping = {};
  fieldMappingArray.value.forEach(item => {
    if (item.key) {
      ruleForm.fieldMapping[item.key] = item.value;
    }
  });
}

// 将默认连接配置数组转换为对象形式
const updateDefaultConnectionConfigObject = () => {
  ruleForm.defaultConnectionConfig = {};
  defaultConnectionConfigArray.value.forEach(item => {
    if (item.protocol && item.port !== null) {
      ruleForm.defaultConnectionConfig[item.protocol] = item.port;
    }
  });
}

// 方案变更处理
const handleSchemeChange = async (value: string) => {
  // 不要重置modelCode，让它保持原来的值
  // ruleForm.modelCode = '';
  if (value) {
    try {
      const models = await cmdbConfigApi.getModelCodesByScheme(value);
      modelOptions.value = models.map(model => ({
        label: model,
        value: model
      }));
    } catch (error) {
      console.error('获取模型编码失败:', error);
      modelOptions.value = [];
    }
  } else {
    modelOptions.value = [];
  }
}

// 创建表格列
const createColumns = (): DataTableColumns<CmdbMappingConfig> => {
  return [
    {
      title: '方案编码',
      key: 'schemeCode'
    },
    {
      title: '模型编码',
      key: 'modelCode'
    },
    {
      title: '目标分类',
      key: 'mapToCategory'
    },
    {
      title: '是否启用',
      key: 'active',
      render(row) {
        return h('span', row.active ? '是' : '否');
      }
    },
    {
      title: '操作',
      key: 'actions',
      render(row) {
        return h('div', [
          h(NButton, {
            size: 'small',
            onClick: () => handleEditRule(row)
          }, { default: () => '编辑' }),
          h(NButton, {
            size: 'small',
            type: 'error',
            style: 'margin-left: 10px;',
            onClick: () => handleDeleteRule(row.id || '')
          }, { default: () => '删除' })
        ]);
      }
    }
  ];
};

const columns = createColumns();

// 加载数据
const loadData = async () => {
  try {
    const result = await cmdbMappingConfigApi.getConfigList({
      page: 1,
      pageSize: 1000 // 获取所有数据
    });
    mappingRules.value = result.items;
  } catch (error) {
    console.error('加载映射规则失败:', error);
  }
}

// 加载方案编码
const loadSchemeCodes = async () => {
  try {
    const schemes = await cmdbConfigApi.getSchemeCodes();
    schemeOptions.value = schemes.map(scheme => ({
      label: scheme,
      value: scheme
    }));
  } catch (error) {
    console.error('加载方案编码失败:', error);
    // 使用默认方案编码
    schemeOptions.value = [
      { label: 'IP工作台', value: 'IP_WORKBENCH' },
      { label: 'IT网管', value: 'IT_NMS' },
      { label: '核心网工作台', value: 'CORE_NET_WORKBENCH' },
      { label: '服务器管理', value: 'SERVER_MANAGEMENT' },
      { label: '数据库管理', value: 'DATABASE_MANAGEMENT' }
    ];
  }
}

// 操作函数
const handleAddRule = () => {
  isEditing.value = false;
  currentEditId.value = '';
  // 重置表单
  Object.assign(ruleForm, {
    id: '',
    schemeCode: '',
    modelCode: '',
    mapToCategory: '',
    fieldMapping: {},
    syncFilter: '',
    defaultConnectionConfig: {},
    active: true
  });
  // 重置数组
  fieldMappingArray.value = [{ key: '', value: '' }];
  defaultConnectionConfigArray.value = [{ protocol: '', port: null }];
  modelOptions.value = [];
  showModal.value = true;
}

const handleEditRule = async (config: CmdbMappingConfig) => {
  isEditing.value = true;
  currentEditId.value = config.id || '';
  // 确保字段映射和默认连接配置是对象
  const fieldMapping = config.fieldMapping && typeof config.fieldMapping === 'object' 
    ? config.fieldMapping 
    : {};
  const defaultConnectionConfig = config.defaultConnectionConfig && typeof config.defaultConnectionConfig === 'object' 
    ? config.defaultConnectionConfig 
    : {};
    
  Object.assign(ruleForm, {
    ...config,
    fieldMapping: { ...fieldMapping },
    defaultConnectionConfig: { ...defaultConnectionConfig }
  });
  
  // 更新数组形式的数据
  updateFieldMappingArray();
  updateDefaultConnectionConfigArray();
  
  // 加载模型选项并保持modelCode选中
  if (config.schemeCode) {
    await handleSchemeChange(config.schemeCode);
    // 确保modelCode保持选中状态
    ruleForm.modelCode = config.modelCode;
  }
  
  showModal.value = true;
}

const handleDeleteRule = async (id: string) => {
  if (confirm('确定要删除该映射规则吗？')) {
    try {
      await cmdbMappingConfigApi.deleteConfig(id);
      await loadData();
    } catch (error) {
      console.error('删除映射规则失败:', error);
    }
  }
}

const handleSaveRule = async (e: Event) => {
  e.preventDefault();
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      try {
        // 更新对象形式的数据
        updateFieldMappingObject();
        updateDefaultConnectionConfigObject();
        
        if (isEditing.value) {
          // 编辑模式
          await cmdbMappingConfigApi.saveConfig(ruleForm);
        } else {
          // 新增模式
          await cmdbMappingConfigApi.saveConfig(ruleForm);
        }
        // 保存成功，关闭弹窗并刷新数据
        showModal.value = false;
        await loadData();
        // 显示成功消息
        alert('映射规则保存成功');
      } catch (error) {
        console.error('保存映射规则失败:', error);
        // 显示错误信息
        const errorMessage = (error as Error).message || '未知错误';
        alert('保存映射规则失败: ' + errorMessage);
        // 不关闭弹窗，让用户可以看到表单内容
      }
    } else {
      console.log('验证失败:', errors);
      alert('表单验证失败，请检查输入内容');
    }
  });
}

onMounted(() => {
  loadData();
  loadSchemeCodes();
});
</script>

<style scoped>
.mapping-config {
  padding: 16px;
}
</style>