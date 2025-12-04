<template>
  <n-card :bordered="false">
    <n-tabs type="line" animated>
      <!-- 基本信息选项卡 -->
      <n-tab-pane name="basic" :tab="$t('script.basicInfo')">
        <n-space vertical>
          <n-grid :cols="2" :x-gap="16" :y-gap="16">
            <n-form-item-gi :span="1" :label="$t('script.scriptName')" required>
              <n-input 
                v-model:value="scriptData.name" 
                :placeholder="$t('script.namePlaceholder')"
              />
            </n-form-item-gi>
            
            <n-form-item-gi :span="1" :label="$t('script.scriptLanguage')" required>
              <n-select 
                v-model:value="scriptData.language" 
                :options="languageOptions"
                :placeholder="$t('script.languagePlaceholder')"
              />
            </n-form-item-gi>
          </n-grid>
          
          <n-form-item :label="$t('script.scriptDescription')">
            <n-input 
              v-model:value="scriptData.description"
              :placeholder="$t('script.descriptionPlaceholder')"
              type="textarea"
              :autosize="{ minRows: 3 }"
            />
          </n-form-item>

          <!-- 标签选择 -->
          <n-form-item v-if="availableTags.length > 0" :label="$t('common.tags')">
            <TagSelector
              :available-tags="availableTags"
              :selected-tags="selectedTags"
              @update:selectedTags="updateSelectedTags"
            />
          </n-form-item>
        </n-space>
      </n-tab-pane>

      <!-- 脚本内容选项卡 -->
      <n-tab-pane name="content" :tab="$t('script.scriptContent')">
        <n-space vertical>
          <!-- 脚本内容编辑器 -->
          <n-card :bordered="false" content-style="padding: 0;">
            <template #header-extra>
              <n-space>
                <n-button 
                  secondary 
                  size="small"
                  :disabled="!scriptData.language"
                  @click="insertTemplate"
                >
                  {{ $t('script.insertTemplate') }}
                </n-button>
                <n-button 
                  type="info" 
                  secondary 
                  size="small"
                  :disabled="!scriptData.content"
                  @click="validateScript"
                >
                  {{ $t('script.syntaxCheck') }}
                </n-button>
                <input 
                  type="file" 
                  ref="fileInput" 
                  @change="handleFileUpload" 
                  accept=".py,.js,.groovy,.sh,.sql"
                  style="display: none"
                >
                <n-button 
                  secondary 
                  size="small"
                  @click="fileInput?.click()"
                >
                  {{ $t('script.importFile') }}
                </n-button>
                <n-button 
                  secondary 
                  size="small"
                  :disabled="!scriptData.content"
                  @click="downloadScript"
                >
                  {{ $t('script.exportFile') }}
                </n-button>
              </n-space>
            </template>
            
            <MonacoEditor
              v-model="scriptData.content"
              :language="scriptData.language"
              :height="editorHeight"
              :theme="editorTheme"
              :options="editorOptions"
              :show-toolbar="true"
              @focus="onEditorFocus"
              @blur="onEditorBlur"
            />
          </n-card>

          <!-- 验证结果 -->
          <div class="validation-result" v-if="validationResult">
            <n-alert 
              :type="validationResult.type === 'success' ? 'success' : 'error'" 
              :show-icon="false"
              style="margin-bottom: 16px;"
            >
              <template #icon>
                <SvgIcon 
                  v-if="validationResult.type === 'success'" 
                  icon="ion:checkmark-outline" 
                  :size="16"
                />
                <SvgIcon 
                  v-else 
                  icon="ion:close-outline" 
                  :size="16"
                />
              </template>
              <div v-html="validationResult.message"></div>
            </n-alert>
          </div>
        </n-space>
      </n-tab-pane>
    </n-tabs>
    
    <template #footer>
      <n-space justify="space-between" align="center">
        <n-text depth="3">
          {{ getStatusInfo() }}
        </n-text>
        <n-space>
          <n-button @click="$emit('cancel')">
            {{ $t('common.cancel') }}
          </n-button>
          <n-button 
            type="primary" 
            :disabled="!canSave"
            @click="handleSave"
          >
            {{ isEditing ? $t('common.edit') : $t('common.create') }}
          </n-button>
        </n-space>
      </n-space>
    </template>
  </n-card>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { 
  NCard, 
  NSpace, 
  NGrid, 
  NFormItem, 
  NFormItemGi, 
  NInput, 
  NSelect, 
  NButton, 
  NIcon, 
  NText,
  NAlert,
  NTabs,
  NTabPane
} from 'naive-ui'
// import { Icon } from '@iconify/vue'  // 禁用远程图标加载
import MonacoEditor from '../common/MonacoEditor.vue'
import TagSelector from '@/components/tag-management/UniversalTagSelector.vue'
import type { TagValue as Tag } from '@/services/tagService'

// 使用全局$t函数进行国际化
declare const $t: (key: string) => string

interface ScriptData {
  id: string
  name: string
  description: string
  language: string
  content: string
  version: string
  tags: string[]
  createdDate: string
  lastModifiedDate: string
}

interface Props {
  script?: ScriptData | null
  isEditing?: boolean
  availableTags?: Tag[]
  editorHeight?: string | number
  editorTheme?: string
}

interface Emits {
  (e: 'save', script: ScriptData): void
  (e: 'cancel'): void
}

const {
  script,
  isEditing = false,
  availableTags = [],
  editorHeight = 400,
  editorTheme = 'vs-dark'
} = defineProps<Props>()

const emit = defineEmits<Emits>()

// 组件状态
const scriptData = ref<ScriptData>({
  id: '',
  name: '',
  description: '',
  language: 'PYTHON',
  content: '',
  version: '1.0.0',
  tags: [],
  createdDate: '',
  lastModifiedDate: ''
})

const selectedTags = ref<Tag[]>([])

// 文件输入引用
const fileInput = ref<HTMLInputElement | null>(null)

// 验证结果
const validationResult = ref<{ type: 'success' | 'error'; message: string } | null>(null)

// 编辑器选项
const editorOptions = {
  fontSize: 14,
  tabSize: 2,
  insertSpaces: true,
  automaticLayout: true,
  minimap: { enabled: true }
}

// 语言选项
const languageOptions = [
  { label: $t('script.languages.PYTHON'), value: 'PYTHON' },
  { label: $t('script.languages.JAVASCRIPT'), value: 'JAVASCRIPT' },
  { label: $t('script.languages.GROOVY'), value: 'GROOVY' },
  { label: $t('script.languages.SHELL'), value: 'SHELL' },
  { label: $t('script.languages.BASH'), value: 'BASH' },
  { label: $t('script.languages.SQL'), value: 'SQL' }
]

// 计算属性：是否可以保存
const canSave = computed(() => {
  return scriptData.value.name.trim() !== '' && 
         scriptData.value.language !== '' && 
         scriptData.value.content.trim() !== ''
})

// 获取内容统计信息
const getContentStats = () => {
  const content = scriptData.value.content || ''
  const lines = content.split('\n').length
  const chars = content.length
  return `${lines} ${$t('script.lines')}, ${chars} ${$t('script.characters')}`
}

// 获取状态信息
const getStatusInfo = () => {
  if (isEditing) {
    return `${$t('script.editMode')} - ${getContentStats()}`
  }
  return `${$t('script.createMode')} - ${getContentStats()}`
}

// 更新选中的标签
const updateSelectedTags = (tags: Tag[]) => {
  selectedTags.value = tags
  scriptData.value.tags = tags.filter(tag => tag.id).map(tag => tag.id!)
}

// 插入模板
const insertTemplate = () => {
  const templates: Record<string, string> = {
    'PYTHON': '# Python脚本模板\n\ndef main():\n    print("Hello, World!")\n\nif __name__ == "__main__":\n    main()\n',
    'JAVASCRIPT': '// JavaScript脚本模板\n\nfunction main() {\n    console.log("Hello, World!");\n}\n\nmain();\n',
    'GROOVY': '// Groovy脚本模板\n\ndef main() {\n    println "Hello, World!"\n}\n\nmain()\n',
    'SHELL': '#!/bin/bash\n\n# Shell脚本模板\necho "Hello, World!"\n',
    'BASH': '#!/bin/bash\n\n# Bash脚本模板\necho "Hello, World!"\n',
    'SQL': '-- SQL脚本模板\n\nSELECT \'Hello, World!\' AS message;\n'
  }
  
  const template = templates[scriptData.value.language] || '# 请输入脚本内容'
  scriptData.value.content = template
}

// 验证脚本
const validateScript = () => {
  // 简单的语法检查模拟
  const content = scriptData.value.content.trim()
  if (content === '') {
    validationResult.value = {
      type: 'error',
      message: $t('script.contentRequired')
    }
    return
  }
  
  // 模拟语法检查结果
  const isValid = Math.random() > 0.3 // 70%概率通过
  validationResult.value = {
    type: isValid ? 'success' : 'error',
    message: isValid ? $t('script.syntaxCheckPassed') : $t('script.syntaxCheckFailed')
  }
}

// 处理文件上传
const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  
  const reader = new FileReader()
  reader.onload = (e) => {
    const content = e.target?.result as string
    scriptData.value.content = content
  }
  reader.readAsText(file)
  
  // 清空文件输入
  target.value = ''
}

// 下载脚本
const downloadScript = () => {
  const content = scriptData.value.content
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  
  const a = document.createElement('a')
  a.href = url
  a.download = `${scriptData.value.name || 'script'}.${getFileExtension()}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  
  URL.revokeObjectURL(url)
}

// 获取文件扩展名
const getFileExtension = () => {
  const extensions: Record<string, string> = {
    'PYTHON': 'py',
    'JAVASCRIPT': 'js',
    'GROOVY': 'groovy',
    'SHELL': 'sh',
    'BASH': 'sh',
    'SQL': 'sql'
  }
  return extensions[scriptData.value.language] || 'txt'
}

// 编辑器获得焦点
const onEditorFocus = () => {
  // 可以在这里添加获得焦点时的逻辑
}

// 编辑器失去焦点
const onEditorBlur = () => {
  // 可以在这里添加失去焦点时的逻辑
}

// 处理保存
const handleSave = () => {
  // 更新时间戳
  const now = new Date().toISOString()
  if (!scriptData.value.createdDate) {
    scriptData.value.createdDate = now
  }
  scriptData.value.lastModifiedDate = now
  
  // 发送保存事件
  emit('save', scriptData.value)
}

// 监听script prop变化
watch(() => script, (newScript) => {
  if (newScript) {
    scriptData.value = { ...newScript }
    
    // 更新选中的标签
    if (availableTags.length > 0) {
      selectedTags.value = availableTags.filter(tag => 
        tag.id && scriptData.value.tags.includes(tag.id)
      )
    }
  }
}, { immediate: true })
</script>