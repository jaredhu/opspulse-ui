<script lang="ts" setup>
defineOptions({ name: 'LocalLogo' });
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="w-full h-full">
    <!-- 外圈圆形 -->
    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="8" />
    
    <!-- 字母 B 的形状 -->
    <path 
      d="M30 25 L30 75 L65 75 C72 75 77 70 77 63 L77 50 C77 43 72 38 65 38 L50 38 L50 25 L30 25 Z M50 38 L65 38 C70 38 73 41 73 45 L73 50 C73 54 70 57 65 57 L50 57 L50 38 Z" 
      fill="currentColor" 
    />
  </svg>
</template>

<style scoped>
/* 移除了重复的样式类，使用Naive UI或UnoCSS提供的工具类 */
</style>