<script setup lang="ts">
import { computed, inject } from 'vue';
import { useFullscreen } from '@vueuse/core';
import { useAppStore } from '../../stores/modules/app';
import { useThemeStore } from '../../stores/modules/theme';
import ThemeButton from './components/theme-button.vue';

defineOptions({
  name: 'GlobalHeader'
});

interface Props {
  /** Whether to show the logo */
  showLogo?: boolean;
  /** Whether to show the menu toggler */
  showMenuToggler?: boolean;
  /** Whether to show the menu */
  showMenu?: boolean;
  /** Collapsed state for sider */
  collapsed?: boolean;
  /** Whether to show breadcrumb */
  showBreadcrumb?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showLogo: true,
  showMenuToggler: false,
  showMenu: true,
  collapsed: false,
  showBreadcrumb: true
});

// 获取布局模式
const layoutMode = inject<'side' | 'top'>('layoutMode', 'side');

const appStore = useAppStore();
const themeStore = useThemeStore();
const { isFullscreen, toggle } = useFullscreen();

// 计算是否显示Logo
const showLogo = computed(() => props.showLogo);

// 计算面包屑容器类
const breadcrumbWrapperClass = computed(() => {
  return 'h-full flex items-center flex-1 overflow-hidden';
});

// 计算右侧功能区类
const rightAreaClass = computed(() => {
  return 'h-full flex items-center justify-end';
});

// 切换侧边栏折叠状态
const toggleCollapsed = () => {
  appStore.toggleSiderCollapse();
};

// 计算是否显示面包屑（在侧边栏模式下显示）
const shouldShowBreadcrumb = computed(() => {
  // 在侧边栏模式下显示面包屑，在顶部菜单模式下不显示
  return layoutMode === 'side' && props.showBreadcrumb && !appStore.isMobile;
});

// 计算header容器类
const headerContainerClass = computed(() => {
  return 'h-full flex items-center px-12px shadow-header transition-300';
});
</script>

<template>
  <div class="h-full flex items-center px-12px">
    <GlobalLogo
      v-if="showLogo"
      :show-title="!appStore.siderCollapse"
      :style="{ width: themeStore.sider.width + 'px' }"
      class="h-full flex-shrink-0"
    />
    <MenuToggler
      v-if="showMenuToggler"
      :collapsed="collapsed"
      @click="toggleCollapsed"
      class="flex-shrink-0"
    />
    <div
      v-if="showMenu"
      class="h-full flex items-center flex-1-hidden"
    >
      <slot name="menu"></slot>
    </div>
    <div
      v-else
      :class="breadcrumbWrapperClass"
    >
      <GlobalBreadcrumb v-if="shouldShowBreadcrumb" />
    </div>
    <div :class="rightAreaClass">
      <GlobalSearch v-if="themeStore.header.globalSearch.visible" class="flex-shrink-0" />
      <FullScreen v-if="!appStore.isMobile" :full="isFullscreen" @click="toggle" class="flex-shrink-0" />
      <LangSwitch
        v-if="themeStore.header.multilingual.visible"
        :lang="appStore.locale"
        :lang-options="appStore.localeOptions"
        @change-lang="appStore.changeLocale"
        class="flex-shrink-0"
      />
      <ThemeSchemaSwitch
        :theme-schema="themeStore.themeScheme"
        :is-dark="themeStore.darkMode"
        @switch="() => themeStore.toggleThemeScheme()"
        class="flex-shrink-0"
      />
      <ThemeButton class="flex-shrink-0" />
      <UserAvatar class="flex-shrink-0" />
    </div>
  </div>
</template>