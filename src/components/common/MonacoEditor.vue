<template>
  <div class="monaco-editor-container">
    <n-card 
      v-if="showToolbar" 
      :bordered="false" 
      content-style="padding: 8px;"
      style="margin-bottom: 8px;"
    >
      <n-space justify="space-between" align="center">
        <n-space>
          <n-tag :bordered="false" type="info">
            语言: {{ language }}
          </n-tag>
          <n-text depth="3">
            {{ editorContent.length }} 字符
          </n-text>
        </n-space>
        <n-space>
          <n-button 
            secondary 
            size="small" 
            :disabled="!canFormat"
            @click="formatCode"
          >
            格式化
          </n-button>
          <n-button 
            type="info" 
            secondary 
            size="small" 
            @click="toggleFullscreen"
          >
            {{ isFullscreen ? '退出全屏' : '全屏' }}
          </n-button>
        </n-space>
      </n-space>
    </n-card>
    <div 
      ref="editorContainer" 
      class="editor-container"
      :class="{ 'fullscreen': isFullscreen }"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick, computed } from 'vue'
import * as monaco from 'monaco-editor'
import { NCard, NSpace, NTag, NText, NButton } from 'naive-ui'

// 扩展Window接口以支持MonacoEnvironment
declare global {
  interface Window {
    MonacoEnvironment?: {
      getWorkerUrl: (workerId: string, label: string) => string
    }
  }
}

interface Props {
  modelValue: string
  language?: string
  theme?: string
  readonly?: boolean
  options?: monaco.editor.IStandaloneEditorConstructionOptions
  height?: string | number
  showToolbar?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
  (e: 'focus'): void
  (e: 'blur'): void
}

const props = defineProps<Props>()

// 使用默认值的computed属性
const language = computed(() => props.language || 'python')
const theme = computed(() => props.theme || 'vs-dark')
const readonly = computed(() => props.readonly || false)
const height = computed(() => props.height || 400)
const showToolbar = computed(() => props.showToolbar !== false)
const options = computed(() => props.options || {})

const emit = defineEmits<Emits>()

// 组件状态
const editorContainer = ref<HTMLElement>()
const editorContent = ref(props.modelValue || '')
const isFullscreen = ref(false)

// Monaco Editor 实例
let editor: monaco.editor.IStandaloneCodeEditor | null = null

// 语言映射
const languageMap: Record<string, string> = {
  'PYTHON': 'python',
  'JAVASCRIPT': 'javascript', 
  'GROOVY': 'java', // Groovy 使用 Java 语法高亮
  'SHELL': 'shell',
  'BASH': 'shell',
  'SQL': 'sql',
  'JSON': 'json',
  'YAML': 'yaml',
  'XML': 'xml'
}

// 获取Monaco语言标识
const getMonacoLanguage = (lang: string): string => {
  return languageMap[lang.toUpperCase()] || lang.toLowerCase()
}

// 检查是否可以格式化
const canFormat = computed(() => {
  const monacoLang = getMonacoLanguage(props.language || '')
  return ['python', 'javascript', 'json', 'sql'].includes(monacoLang)
})

// 初始化编辑器
const initEditor = async () => {
  if (!editorContainer.value) return

  try {
    // 设置Monaco环境
    self.MonacoEnvironment = {
      getWorkerUrl: function (workerId: string, label: string) {
        switch (label) {
          case 'json':
            return new URL('monaco-editor/esm/vs/language/json/json.worker', import.meta.url).href
          case 'css':
          case 'scss':
          case 'less':
            return new URL('monaco-editor/esm/vs/language/css/css.worker', import.meta.url).href
          case 'html':
          case 'handlebars':
          case 'razor':
            return new URL('monaco-editor/esm/vs/language/html/html.worker', import.meta.url).href
          case 'typescript':
          case 'javascript':
            return new URL('monaco-editor/esm/vs/language/typescript/ts.worker', import.meta.url).href
          default:
            return new URL('monaco-editor/esm/vs/editor/editor.worker', import.meta.url).href
        }
      }
    }

    const defaultOptions: monaco.editor.IStandaloneEditorConstructionOptions = {
      value: props.modelValue || '',
      language: getMonacoLanguage(props.language || ''),
      theme: props.theme,
      readOnly: props.readonly,
      fontSize: 14,
      lineNumbers: 'on',
      roundedSelection: false,
      scrollBeyondLastLine: false,
      automaticLayout: true,
      minimap: { enabled: true },
      wordWrap: 'on',
      tabSize: 4,
      insertSpaces: true,
      detectIndentation: true,
      folding: true,
      lineNumbersMinChars: 4,
      glyphMargin: false,
      contextmenu: true,
      scrollbar: {
        vertical: 'visible',
        horizontal: 'visible',
        useShadows: false,
        verticalHasArrows: false,
        horizontalHasArrows: false,
        verticalScrollbarSize: 18,
        horizontalScrollbarSize: 18
      }
    }

    // 合并用户选项
    const editorOptions = { ...defaultOptions, ...props.options }

    // 创建编辑器
    editor = monaco.editor.create(editorContainer.value, editorOptions)

    // 设置容器高度
    const heightValue = height.value
    const heightString = typeof heightValue === 'number' ? `${heightValue}px` : heightValue.toString()
    editorContainer.value.style.height = heightString

    // 监听内容变化
    editor.onDidChangeModelContent(() => {
      const value = editor?.getValue() || ''
      editorContent.value = value
      emit('update:modelValue', value)
      emit('change', value)
    })

    // 监听焦点事件
    editor.onDidFocusEditorText(() => {
      emit('focus')
    })

    editor.onDidBlurEditorText(() => {
      emit('blur')
    })

    // 添加自定义主题
    monaco.editor.defineTheme('custom-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4'
      }
    })

  } catch (error) {
    console.error('Failed to initialize Monaco Editor:', error)
  }
}

// 格式化代码
const formatCode = async () => {
  if (!editor) return

  try {
    // 获取当前模型
    const model = editor.getModel()
    if (!model) return

    // 使用Monaco的格式化功能
    await editor.getAction('editor.action.formatDocument')?.run()
  } catch (error) {
    console.error('Failed to format code:', error)
  }
}

// 切换全屏
const toggleFullscreen = () => {
  isFullscreen.value = !isFullscreen.value
  // 等待DOM更新后重新布局编辑器
  nextTick(() => {
    editor?.layout()
  })
}

// 更新编辑器值
const updateValue = (value: string) => {
  if (editor && editor.getValue() !== value) {
    editor.setValue(value)
  }
}

// 更新编辑器语言
const updateLanguage = (lang: string) => {
  if (editor) {
    const monacoLang = getMonacoLanguage(lang)
    const model = editor.getModel()
    if (model) {
      monaco.editor.setModelLanguage(model, monacoLang)
    }
  }
}

// 更新编辑器主题
const updateTheme = (theme: string) => {
  monaco.editor.setTheme(theme)
}

// 组件挂载时初始化编辑器
onMounted(() => {
  initEditor()
})

// 组件卸载时销毁编辑器
onUnmounted(() => {
  if (editor) {
    editor.dispose()
    editor = null
  }
})

// 监听modelValue变化
watch(() => props.modelValue, (newValue) => {
  updateValue(newValue || '')
}, { immediate: true })

// 监听language变化
watch(() => props.language, (newLang) => {
  if (newLang) {
    updateLanguage(newLang)
  }
})

// 监听theme变化
watch(() => props.theme, (newTheme) => {
  if (newTheme) {
    updateTheme(newTheme)
  }
})

// 监听height变化
watch(() => props.height, (newHeight) => {
  if (newHeight && editorContainer.value) {
    const heightString = typeof newHeight === 'number' ? `${newHeight}px` : newHeight.toString()
    editorContainer.value.style.height = heightString
    editor?.layout()
  }
})

// 监听全屏状态变化
watch(isFullscreen, () => {
  editor?.layout()
})

// 暴露方法给父组件
defineExpose({
  formatCode,
  toggleFullscreen
})
</script>

<style scoped>
.monaco-editor-container {
  width: 100%;
}

.editor-container {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}

.editor-container.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1000;
  border: none;
  border-radius: 0;
}
</style>