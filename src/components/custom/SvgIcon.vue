<script setup lang="ts">
import { computed } from 'vue';
import type { CSSProperties } from 'vue';
// 导入常用的图标组件
import { 
  HomeOutline,
  GridOutline,
  DocumentTextOutline,
  SettingsOutline,
  PersonOutline,
  PeopleOutline,
  PersonCircleOutline,
  ChatbubblesOutline,
  NotificationsOutline,
  LockClosedOutline,
  CodeOutline,
  HammerOutline,
  FileTrayOutline,
  BarChartOutline,
  PieChartOutline,
  ListOutline,
  LayersOutline,
  AppsOutline,
  CloudOutline,
  ServerOutline,
  TerminalOutline,
  GitBranchOutline,
  BugOutline,
  HelpCircleOutline,
  InformationCircleOutline,
  WarningOutline,
  AlertOutline,
  PricetagsOutline,
  ReloadOutline,
  CheckmarkOutline,
  CloseOutline,
  SunnyOutline,
  MoonOutline,
  ContrastOutline,
  ContractOutline,
  ExpandOutline,
  LanguageOutline,
  ColorPaletteOutline,
  MenuOutline,
  CaretBackOutline,
  CaretForwardOutline
} from '@vicons/ionicons5';

interface Props {
  /** Icon name */
  icon?: string;
  /** Icon size */
  size?: number;
  /** Icon color */
  color?: string;
}

const props = withDefaults(defineProps<Props>(), {
  icon: '',
  size: 16,
  color: 'currentColor'
});

console.log('SvgIcon组件 props:', props);

const iconStyle = computed<CSSProperties>(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  color: props.color
}));

const isLocalIcon = computed(() => {
  // 判断是否为本地图标
  const localIcons = ['no-permission', 'not-found', 'network-error', 'service-error', 'empty-data', 'logo'];
  return Boolean(props.icon) && localIcons.includes(props.icon);
});

const localIcon = computed(() => {
  return props.icon || '';
});

// 图标映射
const iconMap = {
  'ion:home-outline': HomeOutline,
  'ion:grid-outline': GridOutline,
  'ion:document-text-outline': DocumentTextOutline,
  'ion:settings-outline': SettingsOutline,
  'ion:person-outline': PersonOutline,
  'ion:people-outline': PeopleOutline,
  'ion:person-circle-outline': PersonCircleOutline,
  'ion:chatbubbles-outline': ChatbubblesOutline,
  'ion:notifications-outline': NotificationsOutline,
  'ion:lock-closed-outline': LockClosedOutline,
  'ion:code-outline': CodeOutline,
  'ion:hammer-outline': HammerOutline,
  'ion:file-tray-outline': FileTrayOutline,
  'ion:bar-chart-outline': BarChartOutline,
  'ion:pie-chart-outline': PieChartOutline,
  'ion:list-outline': ListOutline,
  'ion:layers-outline': LayersOutline,
  'ion:apps-outline': AppsOutline,
  'ion:cloud-outline': CloudOutline,
  'ion:server-outline': ServerOutline,
  'ion:terminal-outline': TerminalOutline,
  'ion:git-branch-outline': GitBranchOutline,
  'ion:bug-outline': BugOutline,
  'ion:help-circle-outline': HelpCircleOutline,
  'ion:information-circle-outline': InformationCircleOutline,
  'ion:warning-outline': WarningOutline,
  'ion:alert-outline': AlertOutline,
  'ion:pricetags-outline': PricetagsOutline,
  'ion:reload-outline': ReloadOutline,
  'ion:checkmark-outline': CheckmarkOutline,
  'ion:close-outline': CloseOutline,
  'ion:sunny-outline': SunnyOutline,
  'ion:moon-outline': MoonOutline,
  'ion:contrast-outline': ContrastOutline,
  'ion:contract-outline': ContractOutline,
  'ion:expand-outline': ExpandOutline,
  'ion:language-outline': LanguageOutline,
  'ion:color-palette-outline': ColorPaletteOutline,
  'ion:menu-outline': MenuOutline,
  'ion:caret-back-outline': CaretBackOutline,
  'ion:caret-forward-outline': CaretForwardOutline
};

// 获取图标组件
const DynamicIcon = computed(() => {
  if (!props.icon || isLocalIcon.value) {
    return null;
  }
  
  // 直接从映射中获取图标组件
  return iconMap[props.icon as keyof typeof iconMap] || null;
});
</script>

<template>
  <!-- 使用本地图标库 -->
  <component
    v-if="DynamicIcon"
    :is="DynamicIcon"
    :style="iconStyle"
    class="svg-icon"
  />
  <svg
    v-else-if="isLocalIcon && localIcon === 'no-permission'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" />
  </svg>
  <svg
    v-else-if="isLocalIcon && localIcon === 'not-found'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z" />
  </svg>
  <svg
    v-else-if="isLocalIcon && localIcon === 'network-error'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z" />
  </svg>
  <svg
    v-else-if="isLocalIcon && localIcon === 'service-error'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z" />
  </svg>
  <svg
    v-else-if="isLocalIcon && localIcon === 'empty-data'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 24 24"
  >
    <path fill="currentColor" d="M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z" />
  </svg>
  <svg
    v-else-if="isLocalIcon && localIcon === 'logo'"
    :style="iconStyle"
    class="svg-icon"
    viewBox="0 0 100 100"
  >
    <!-- 外圈圆形 -->
    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="8" />
    
    <!-- 字母 B 的形状 -->
    <path 
      d="M30 25 L30 75 L65 75 C72 75 77 70 77 63 L77 50 C77 43 72 38 65 38 L50 38 L50 25 L30 25 Z M50 38 L65 38 C70 38 73 41 73 45 L73 50 C73 54 70 57 65 57 L50 57 L50 38 Z" 
      fill="currentColor" 
    />
  </svg>
  <span v-else class="icon-placeholder" :style="iconStyle"></span>
</template>

<style scoped>
.svg-icon {
  display: inline-block;
  fill: currentColor;
  vertical-align: middle;
}

.icon-placeholder {
  display: inline-block;
  background-color: #ccc;
  border-radius: 4px;
}
</style>