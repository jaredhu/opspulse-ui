<template>
  <div class="resource-detail">
    <n-page-header :title="resourceData.name" @back="handleBack">
      <template #avatar>
        <n-avatar>
          <SvgIcon name="ion:server-outline" :size="24" />
        </n-avatar>
      </template>
      <template #extra>
        <n-space>
          <n-button @click="handleTestConnection">测试连接</n-button>
          <n-button type="primary" @click="handleEdit">编辑</n-button>
        </n-space>
      </template>
    </n-page-header>
    
    <n-layout has-sider class="layout-container">
      <!-- 左侧概览 -->
      <n-layout-sider 
        bordered 
        width="300" 
        content-style="padding: 24px;"
        class="left-sidebar"
        :native-scrollbar="false"
      >
        <!-- 基本信息 -->
        <n-descriptions label-placement="left" bordered :column="1">
          <n-descriptions-item label="资源名称">
            {{ resourceData.name }}
          </n-descriptions-item>
          <n-descriptions-item label="管理IP">
            <n-button text @click="copyToClipboard(resourceData.manageIp)">
              {{ resourceData.manageIp }}
            </n-button>
          </n-descriptions-item>
          <n-descriptions-item label="CMDB方案">
            {{ resourceData.cmdbScheme }}
          </n-descriptions-item>
          <n-descriptions-item label="CMDB模型">
            {{ resourceData.cmdbModel }}
          </n-descriptions-item>
          <n-descriptions-item label="CMDB ID">
            {{ resourceData.cmdbId }}
          </n-descriptions-item>
          <n-descriptions-item label="同步时间">
            {{ resourceData.syncTime }}
          </n-descriptions-item>
          <n-descriptions-item label="内部大类">
            {{ getCategoryDesc(resourceData.category) }}
          </n-descriptions-item>
          <n-descriptions-item label="连接状态">
            <n-tag :type="getStatusTagType(resourceData.status)">
              {{ getStatusDesc(resourceData.status) }}
            </n-tag>
          </n-descriptions-item>
        </n-descriptions>
        
        <!-- 标签管理 -->
        <n-divider title-placement="left">标签管理</n-divider>
        <div class="tag-management">
          <n-space>
            <n-tag 
              v-for="tag in resourceData.tags" 
              :key="tag" 
              closable 
              @close="removeTag(tag)"
            >
              {{ tag }}
            </n-tag>
          </n-space>
          <!-- 使用专业的标签选择器组件 -->
          <UniversalTagSelector 
            :model-value="selectedTagObjects"
            @update:modelValue="handleTagSelectionChange"
            style="margin-top: 10px;"
          />
          <n-button 
            type="primary" 
            style="margin-top: 10px; width: 100%;"
            @click="showTagManager"
          >
            标签管理
          </n-button>
        </div>
        
        <n-button 
          text 
          type="primary" 
          style="margin-top: 20px;"
          @click="handleJumpToCMDB"
        >
          跳转到CMDB
        </n-button>
      </n-layout-sider>
      
      <!-- 右侧Tab内容 -->
      <n-layout content-style="padding: 24px;" class="right-content">
        <n-tabs type="line" animated>
          <n-tab-pane name="connectivity" tab="连接配置">
            <ConnectivityTab :resource-id="resourceId" />
          </n-tab-pane>
          <n-tab-pane name="execution" tab="执行记录">
            <ExecutionHistoryTab :resource-id="resourceId" />
          </n-tab-pane>
          <n-tab-pane name="audit" tab="变更审计">
            <AuditTab :resource-id="resourceId" />
          </n-tab-pane>
        </n-tabs>
      </n-layout>
    </n-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { 
  NPageHeader, 
  NAvatar, 
  NLayout, 
  NLayoutSider, 
  NDescriptions, 
  NDescriptionsItem, 
  NDivider, 
  NSpace, 
  NTag, 
  NInputGroup, 
  NInput, 
  NButton,
  NTabs,
  NTabPane
} from 'naive-ui'
import SvgIcon from '../../components/custom/SvgIcon.vue'
import ConnectivityTab from './ConnectivityTab.vue'
import ExecutionHistoryTab from './ExecutionHistoryTab.vue'
import AuditTab from './AuditTab.vue'
import UniversalTagSelector from '@/components/tag-management/UniversalTagSelector.vue'
import { resourceApi, type Resource } from '@/services/resourceService'
import { getCategoryDescription, getStatusDescription, getStatusType } from '@/services/enumService'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'

// 定义标签对象接口
interface TagObject {
  id: string
  categoryId: string
  categoryName: string
  name: string
  value: string
  color?: string
}

// 路由
const router = useRouter()
const route = useRoute()

// 从路由参数中获取资源ID
const resourceId = route.params.id as string

// 资源数据
const resourceData = ref<Resource>({
  id: '',
  name: '',
  manageIp: '',
  cmdbScheme: '',
  cmdbModel: '',
  cmdbId: '',
  syncTime: '',
  category: '',
  status: 'unconfigured',
  tags: [],
  protocols: [],
  vendor: '',
  model: '',
  location: '',
  department: ''
})

// 标签管理
const selectedTagObjects = ref<TagObject[]>([])

// 加载资源数据
const loadResourceData = async () => {
  try {
    const data = await resourceApi.getResourceById(resourceId)
    resourceData.value = data
    
    // 初始化标签选择器的值
    initializeSelectedTags(data.tags)
  } catch (error) {
    console.error('获取资源详情失败:', error)
  }
}

// 初始化标签选择器的值
const initializeSelectedTags = (tags: string[]) => {
  // 将标签字符串转换为标签对象格式
  const tagObjects = tags.map(tag => {
    // 假设标签格式为 "分类名:标签值"
    const parts = tag.split(':')
    if (parts.length === 2) {
      // 为选中的标签生成一个唯一的ID
      const tagId = `${parts[0]}:${parts[1]}`
      return {
        id: tagId,
        categoryId: '', // 这里暂时留空，UniversalTagSelector会根据categoryName匹配
        categoryName: parts[0],
        name: parts[1],
        value: parts[1]
      }
    }
    // 如果不是标准格式，创建一个简单的对象
    return {
      id: tag,
      categoryId: '',
      categoryName: '自定义',
      name: tag,
      value: tag
    }
  })
  
  selectedTagObjects.value = tagObjects
}

// 获取分类描述（同步版本，用于模板）
const getCategoryDesc = (code: string) => {
  // 这里可以使用缓存的数据或者默认值
  return code || '-';
}

// 获取状态描述（同步版本，用于模板）
const getStatusDesc = (code: string) => {
  // 这里可以使用缓存的数据或者默认值
  return code || '未知';
}

// 获取状态类型（同步版本，用于模板）
const getStatusTagType = (code: string): any => {
  const typeMap: Record<string, any> = {
    'online': 'success',
    'offline': 'error',
    'unconfigured': 'default',
    'protocol_error': 'warning',
    'auth_failed': 'error'
  }
  return typeMap[code] || 'default'
}

// 移除标签
const removeTag = (tag: string) => {
  const index = resourceData.value.tags.indexOf(tag)
  if (index > -1) {
    resourceData.value.tags.splice(index, 1)
  }
}

// 处理标签选择变化
const handleTagSelectionChange = (selectedTagObjects: TagObject[]) => {
  // 将选中的标签对象转换为标签字符串数组
  const tagStrings = selectedTagObjects.map(tagObj => `${tagObj.categoryName}:${tagObj.value}`);
  resourceData.value.tags = tagStrings;
}

// 显示标签管理
const showTagManager = () => {
  // 跳转到标签管理页面
  router.push('/tag-management')
}

// 操作函数
const handleBack = () => {
  router.back()
}

const handleTestConnection = async () => {
  try {
    const result = await resourceApi.testConnection(resourceId)
    alert(result ? '连接测试成功' : '连接测试失败')
  } catch (error) {
    console.error('测试连接失败:', error)
    alert('测试连接失败')
  }
}

const handleEdit = () => {
  console.log('编辑资源')
}

const handleJumpToCMDB = () => {
  console.log('跳转到CMDB')
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
  console.log('已复制到剪贴板:', text)
}

onMounted(() => {
  loadResourceData()
})
</script>

<style scoped>
.resource-detail {
  padding: 16px;
}

.layout-container {
  margin-top: 16px;
  display: flex;
  flex-direction: row;
  min-width: 100%;
}

.left-sidebar {
  max-height: calc(100vh - 150px);
  overflow-y: auto;
  flex-shrink: 0;
}

.right-content {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
}

/* 修复横向滚动问题 */
.n-layout,
.n-layout-content {
  max-width: 100%;
  overflow-x: hidden;
}
</style>