<script setup lang="ts">
defineOptions({
  name: 'GlobalFooter'
});
</script>

<template>
  <div class="h-full flex-center" style="min-height: 48px;">
    <a href="https://github.com/your-org/bnmt-job-executor" target="_blank" rel="noopener noreferrer" class="w-full text-center">
      Copyright MIT © 2023-{{ new Date().getFullYear() }} BNMT Job Executor
    </a>
  </div>
</template>

<style scoped>
/* 添加缺失的工具类 */
.h-full {
  height: 100%;
}

.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 确保footer内容居中显示 */
a {
  text-align: center;
  text-decoration: none;
  color: inherit;
}

.w-full {
  width: 100%;
}

.text-center {
  text-align: center;
}
</style>