<template>
  <n-layout-content content-style="padding: 24px;">
    <n-card style="max-width: 800px; margin: 0 auto;">
      <n-result 
        status="info" 
        :title="$t('page.home')" 
        :description="$t('page.description')"
      >
        <template #icon>
          <n-icon :size="48" color="#2080f0">
            <!-- 使用本地图标组件 -->
            <HomeOutline />
          </n-icon>
        </template>
        <template #footer>
          <n-alert :title="$t('page.tip')" type="info" style="margin-top: 24px;">
            {{ $t('page.tipDescription') }}
          </n-alert>
        </template>
      </n-result>
    </n-card>
  </n-layout-content>
</template>

<script setup lang="ts">
import { NLayoutContent, NCard, NResult, NAlert, NIcon } from 'naive-ui'
import { HomeOutline } from '@vicons/ionicons5'  // 使用本地图标库
import { useI18n } from 'vue-i18n'
import { onMounted } from 'vue'

defineOptions({
  name: 'HomeView'
})

const { t, locale } = useI18n()

// 添加调试信息
onMounted(() => {
  console.log('首页组件挂载，当前语言:', locale.value)
  console.log('首页标题:', t('page.home'))
  console.log('首页描述:', t('page.description'))
  console.log('提示标题:', t('page.tip'))
  console.log('提示描述:', t('page.tipDescription'))
})
</script>