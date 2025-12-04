<template>
  <div class="resource-management">
    <!-- 使用路由视图显示子页面 -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
// 这是一个布局组件，用于显示资源管理模块的各个子页面
// 通过路由配置，不同的子路径会显示不同的组件
</script>

<style scoped>
.resource-management {
  padding: 16px;
  height: 100%;
}
</style>