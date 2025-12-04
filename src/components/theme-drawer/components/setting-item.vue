<script setup lang="ts">
defineOptions({
  name: 'SettingItem'
});

interface Props {
  label: string;
}

defineProps<Props>();
</script>

<template>
  <div class="flex items-center justify-between gap-12px py-12px">
    <div class="flex-1">
      <slot name="label">
        {{ label }}
      </slot>
    </div>
    <div>
      <slot></slot>
    </div>
    <div>
      <slot name="suffix"></slot>
    </div>
  </div>
</template>

<style scoped>
/* 移除所有自定义样式，依赖Naive UI的默认样式 */
</style>