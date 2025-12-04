<script setup lang="ts">
import { computed } from 'vue';
import { useAppStore } from '@/stores/modules/app';
import { useThemeStore } from '@/stores/modules/theme';
import { useRouteStore } from '@/stores/modules/route';
import { NScrollbar } from 'naive-ui';
import GlobalLogo from '../global-logo/index.vue';

defineOptions({
  name: 'GlobalSider'
});

const props = defineProps<{
  collapsed: boolean;
}>();

const themeStore = useThemeStore();
</script>

<template>
  <aside
    class="h-full flex flex-col"
    :style="{
      width: collapsed ? themeStore.sider.collapsedWidth + 'px' : themeStore.sider.width + 'px',
      height: '100vh',
      borderRight: '1px solid var(--n-border-color)'
    }"
  >
    <GlobalLogo
      :show-title="!collapsed"
      :style="{ height: themeStore.header.height + 'px' }"
      class="flex-shrink-0"
    />
    <div class="flex-1 overflow-hidden">
      <NScrollbar class="h-full">
        <slot name="menu" />
      </NScrollbar>
    </div>
  </aside>
</template>