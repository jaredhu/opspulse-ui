<template>
  <div class="universal-tag-selector">
    <n-select
      multiple
      filterable
      tag
      v-model:value="selectedTags"
      :options="formattedOptions"
      :render-tag="renderTag"
      placeholder="请选择或输入标签"
      @click="handleClick"
    >
      <template #arrow>
        <n-icon>
          <ChevronDown />
        </n-icon>
      </template>
    </n-select>

    <!-- 标签选择面板 -->
    <n-popover
      v-model:show="showPopover"
      trigger="manual"
      placement="bottom-start"
      style="padding: 0; width: 500px;"
    >
      <template #trigger>
        <!-- 触发元素为空，通过代码控制显示 -->
        <div style="position: absolute; opacity: 0;"></div>
      </template>
      <div class="tag-selector-panel">
        <n-layout has-sider style="height: 400px;">
          <!-- 一级菜单：分类 -->
          <n-layout-sider
            bordered
            :width="200"
            collapse-mode="width"
            :collapsed-width="64"
          >
            <n-menu
              :options="categoryMenuOptions"
              :value="selectedCategory"
              @update:value="handleCategorySelect"
            />
          </n-layout-sider>

          <!-- 二级菜单：标签值 -->
          <n-layout>
            <n-layout-content style="padding: 16px;">
              <div class="tag-search">
                <n-input 
                  v-model:value="searchKeyword" 
                  placeholder="搜索标签值"
                  clearable
                >
                  <template #prefix>
                    <n-icon>
                      <Search />
                    </n-icon>
                  </template>
                </n-input>
              </div>
              
              <div class="tag-values">
                <n-checkbox-group 
                  v-model:value="selectedValues" 
                  @update:value="handleValueSelect"
                >
                  <n-grid :cols="3" :x-gap="8" :y-gap="8">
                    <n-grid-item 
                      v-for="value in filteredTagValues" 
                      :key="value.id"
                    >
                      <n-checkbox 
                        :value="value.id" 
                        :style="{ 
                          backgroundColor: value.color || getCategoryColor(value.categoryId) || '#f5f5f5',
                          color: isLightColor(value.color || getCategoryColor(value.categoryId) || '#f5f5f5') ? '#000' : '#fff'
                        }"
                        class="tag-checkbox"
                      >
                        {{ value.name }}
                      </n-checkbox>
                    </n-grid-item>
                  </n-grid>
                </n-checkbox-group>
              </div>
            </n-layout-content>
          </n-layout>
        </n-layout>
      </div>
    </n-popover>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, h } from 'vue'
import { 
  NSelect, 
  NPopover, 
  NLayout, 
  NLayoutSider, 
  NLayoutContent, 
  NMenu, 
  NInput, 
  NCheckboxGroup, 
  NCheckbox, 
  NGrid, 
  NGridItem, 
  NIcon,
  NTag
} from 'naive-ui'
// 图标可以通过字符串直接使用，无需额外导入
import { tagCategoryApi, tagValueApi } from '@/services/tagService'
import type { TagCategory, TagValue } from '@/services/tagService'

// 定义事件
const emit = defineEmits<{
  (e: 'update:modelValue', value: SelectedTag[]): void
}>()

// 定义属性
const props = defineProps<{
  modelValue?: SelectedTag[]
}>()

// 选中的标签
const selectedTags = ref<string[]>(props.modelValue?.map(tag => tag.id) || [])

// 显示选择面板
const showPopover = ref(false)

// 分类列表
const categoryList = ref<TagCategory[]>([])

// 标签值列表
const tagValueList = ref<TagValueWithCategory[]>([])

// 选中的分类
const selectedCategory = ref<string | null>(null)

// 选中的标签值
const selectedValues = ref<string[]>([])

// 搜索关键字
const searchKeyword = ref('')

// 选中的标签格式化
interface SelectedTag {
  id: string
  categoryId: string
  categoryName: string
  name: string
  value: string
  color?: string
}

// 带分类信息的标签值
interface TagValueWithCategory extends TagValue {
  categoryId: string
  categoryName: string
}

// 计算属性：格式化的选项
const formattedOptions = computed(() => {
  return selectedTags.value.map(tagId => {
    const tag = getSelectedTagById(tagId)
    if (tag) {
      return {
        label: tagId,
        value: tagId
      }
    }
    return {
      label: tagId,
      value: tagId
    }
  })
})

// 计算属性：分类菜单选项
const categoryMenuOptions = computed(() => {
  return categoryList.value.map((category: TagCategory) => ({
    label: category.name,
    key: category.id,
    icon: () => h('div', {
      style: {
        width: '12px',
        height: '12px',
        backgroundColor: category.color || '#ccc',
        borderRadius: '50%'
      }
    })
  }))
})

// 计算属性：过滤后的标签值
const filteredTagValues = computed(() => {
  let values = tagValueList.value
  
  // 根据选中的分类过滤
  if (selectedCategory.value) {
    values = values.filter(value => value.categoryId === selectedCategory.value)
  }
  
  // 根据搜索关键字过滤
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    values = values.filter((value: TagValueWithCategory) => 
      value.name.toLowerCase().includes(keyword) || 
      value.value.toLowerCase().includes(keyword)
    )
  }
  
  return values
})

// 渲染标签
const renderTag = ({ option }: { option: any }) => {
  return h(NTag, {
    style: {
      backgroundColor: option.color || '#f5f5f5',
      color: isLightColor(option.color || '#f5f5f5') ? '#000' : '#fff'
    }
  }, { default: () => option.label })
}

// 处理点击事件
const handleClick = () => {
  showPopover.value = true
}

// 处理分类选择
const handleCategorySelect = (key: string) => {
  selectedCategory.value = key
}

// 处理标签值选择
const handleValueSelect = (valueIds: (string | number)[]) => {
  // 处理互斥逻辑
  const newValueIds = [...valueIds] as string[]
  
  // 获取当前选中的标签值
  const currentValues = tagValueList.value.filter((v: TagValueWithCategory) => valueIds.includes(v.id!))
  
  // 检查是否有互斥的分类
  const exclusiveCategories: string[] = []
  categoryList.value.forEach((category: TagCategory) => {
    if (category.exclusive) {
      const hasSelectedInCategory = currentValues.some(v => v.categoryId === category.id)
      if (hasSelectedInCategory) {
        if (category.id) exclusiveCategories.push(category.id)
      }
    }
  })
  
  // 如果有互斥分类，需要移除同分类下的其他标签
  if (exclusiveCategories.length > 0) {
    const filteredValueIds = [...valueIds]
    
    exclusiveCategories.forEach(categoryId => {
      // 获取该分类下所有的标签值
      const categoryValues = tagValueList.value
        .filter(v => v.categoryId === categoryId)
        .map(v => v.id!)
      
      // 获取当前选中的该分类下的标签值
      const selectedCategoryValues = currentValues
        .filter(v => v.categoryId === categoryId)
        .map(v => v.id!)
      
      // 如果选中了多个，则只保留最后一个
      if (selectedCategoryValues.length > 1) {
        const lastSelected = selectedCategoryValues[selectedCategoryValues.length - 1]
        // 移除该分类下的其他标签值
        categoryValues.forEach(valId => {
          if (valId !== lastSelected) {
            const index = filteredValueIds.indexOf(valId!)
            if (index > -1) {
              filteredValueIds.splice(index, 1)
            }
          }
        })
      }
    })
    
    selectedValues.value = filteredValueIds as string[]
  } else {
    selectedValues.value = valueIds as string[]
  }
  
  // 更新选中的标签
  updateSelectedTags()
}

// 更新选中的标签
const updateSelectedTags = () => {
  const selectedTagObjects: SelectedTag[] = []
  
  selectedValues.value.forEach(valueId => {
    const tagValue = tagValueList.value.find(v => v.id === valueId)
    if (tagValue) {
      const category = categoryList.value.find((c: TagCategory) => c.id === tagValue.categoryId)
      if (category) {
        selectedTagObjects.push({
          id: tagValue.id!,
          categoryId: category.id!,
          categoryName: category.name,
          name: tagValue.name,
          value: tagValue.value,
          color: tagValue.color || category.color
        })
      }
    }
  })
  
  // 触发更新事件
  emit('update:modelValue', selectedTagObjects)
}

// 根据ID获取选中的标签
const getSelectedTagById = (id: string) => {
  // 这里需要根据实际的选中标签数据来获取
  // 暂时返回空值，实际项目中需要从store或props中获取
  return null
}

// 获取分类颜色
const getCategoryColor = (categoryId: string) => {
  const category = categoryList.value.find(c => c.id === categoryId)
  return category?.color
}

// 判断颜色是否为浅色
const isLightColor = (color: string) => {
  // 简单判断颜色深浅的函数
  if (!color) return true
  
  // 移除 # 号
  const hex = color.replace('#', '')
  
  // 转换为RGB值
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  
  // 计算亮度
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  
  return brightness > 128
}

// 加载分类和标签值
const loadData = async () => {
  try {
    // 加载分类
    const categoryResponse = await tagCategoryApi.getAllTagCategories()
    categoryList.value = categoryResponse
    
    // 加载所有带分类信息的标签值
    const valueResponse = await tagValueApi.getAllTagValuesWithCategory()
    tagValueList.value = valueResponse
  } catch (error) {
    console.error('加载标签数据失败:', error)
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadData()
})
</script>

<style scoped>
.universal-tag-selector {
  width: 100%;
}

.tag-selector-panel {
  width: 500px;
}

.tag-search {
  margin-bottom: 16px;
}

.tag-values {
  max-height: 300px;
  overflow-y: auto;
}

.tag-checkbox {
  width: 100%;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-checkbox:hover {
  opacity: 0.8;
}
</style>