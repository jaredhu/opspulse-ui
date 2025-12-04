<script setup lang="ts">
import { computed } from 'vue';
import { useThemeStore } from '@/stores/modules/theme';
import { setupMenuContext } from './context';
import AppMenu from '@/components/app/AppMenu.vue';

// 设置菜单上下文
setupMenuContext();

defineOptions({
  name: 'GlobalMenu'
});

const themeStore = useThemeStore();

const menuMode = computed(() => {
  return themeStore.layout.mode === 'horizontal' ? 'horizontal' : 'vertical';
});
</script>

<template>
  <AppMenu :mode="menuMode" />
</template>

<style scoped></style>