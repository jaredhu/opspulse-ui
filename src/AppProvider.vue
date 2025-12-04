<script setup lang="ts">
import { computed, defineComponent, watch, onMounted } from 'vue';
import { createTextVNode } from 'vue';
import { useRoute } from 'vue-router';
import { NDialogProvider, NLoadingBarProvider, NMessageProvider, NNotificationProvider, useDialog, useLoadingBar, useMessage, useNotification } from 'naive-ui';
import BlankLayout from '@/layouts/blank-layout/index.vue';
import NaiveLayout from '@/layouts/naive-layout/index.vue';

defineOptions({
  name: 'AppProvider'
});

const route = useRoute();

const ContextHolder = defineComponent({
  name: 'ContextHolder',
  setup() {
    function register() {
      window.$loadingBar = useLoadingBar();
      window.$dialog = useDialog();
      window.$message = useMessage();
      window.$notification = useNotification();
    }

    register();

    return () => createTextVNode();
  }
});

// 计算当前路由应使用的布局
const layoutComponent = computed(() => {
  // 检查是否启用Naive UI布局
  const useNaiveLayout = true; // 可以通过配置控制
  
  const layoutName = route.meta.layout as string || 'base';
  if (layoutName === 'blank') {
    return BlankLayout;
  }
  
  // 返回Naive UI布局组件
  return useNaiveLayout ? NaiveLayout : NaiveLayout; // 现在始终返回NaiveLayout
});

// 应用挂载后初始化标签页
onMounted(() => {
  console.log('AppProvider挂载完成，当前路由:', route);
});
</script>

<template>
  <NLoadingBarProvider>
    <NDialogProvider>
      <NNotificationProvider>
        <NMessageProvider>
          <ContextHolder />
          <component :is="layoutComponent"/>
        </NMessageProvider>
      </NNotificationProvider>
    </NDialogProvider>
  </NLoadingBarProvider>
</template>

<style scoped></style>