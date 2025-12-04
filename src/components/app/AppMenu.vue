<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { NMenu } from 'naive-ui';
import { useAppStore } from '@/stores/modules/app';
import { useThemeStore } from '@/stores/modules/theme';
import { useRouteStore } from '@/stores/modules/route';
import { useRouterPush } from '@/hooks/common/router';
import { useMenu } from '@/components/global-menu/context';
import type { MenuOption } from 'naive-ui';

defineOptions({
  name: 'AppMenu'
});

// 定义 emit 事件
const emit = defineEmits<{
  (e: 'update:expandedKeys', keys: string[]): void;
}>();

// 定义组件属性
interface Props {
  /** 菜单模式：垂直或水平 */
  mode?: 'vertical' | 'horizontal';
  /** 展开的菜单键（v-model） */
  expandedKeys?: string[];
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'vertical',
  expandedKeys: () => []
});

const route = useRoute();
const appStore = useAppStore();
const themeStore = useThemeStore();
const routeStore = useRouteStore();
const { routerPushByKey } = useRouterPush();
const { selectedKey } = useMenu();

// 响应式处理相关
const isMobile = computed(() => appStore.isMobile);
const siderCollapse = computed(() => appStore.siderCollapse);

// 主题相关
const inverted = computed(() => !themeStore.darkMode && themeStore.sider.inverted);

// 展开的菜单键（仅垂直模式使用）
const expandedKeys = ref<string[]>([]);

// 菜单选项
const menuOptions = computed(() => routeStore.menus || []);

// 计算实际使用的模式（考虑响应式）
const actualMode = computed(() => {
  // 在移动端且为水平模式时，切换为垂直模式以获得更好的体验
  if (isMobile.value && props.mode === 'horizontal') {
    return 'vertical';
  }
  return props.mode;
});

// 是否启用响应式（仅水平模式）
const responsive = computed(() => {
  return actualMode.value === 'horizontal';
});

// 查找当前选中菜单项的父级菜单，并展开它们
function findParentKeys(menuItems: MenuOption[], targetKey: string): string[] {
  // 使用非递归的简单实现
  const queue: Array<{ item: MenuOption; path: string[] }> = 
    menuItems.map(item => ({ item, path: [] }));
  
  while (queue.length > 0) {
    const { item, path } = queue.shift()!;
    
    if (item.key === targetKey) {
      return path;
    }
    
    if (item.children && item.children.length > 0) {
      const newPath = [...path, item.key as string];
      item.children.forEach(child => {
        queue.push({ 
          item: child as MenuOption, 
          path: newPath 
        });
      });
    }
  }
  
  return [];
}

// 更新展开的菜单项（仅垂直模式）
function updateExpandedKeys() {
  if (actualMode.value !== 'vertical' || siderCollapse.value || !selectedKey.value) {
    expandedKeys.value = [];
    return;
  }

  // 获取需要展开的菜单键
  // @ts-ignore: Type instantiation is excessively deep and possibly infinite
  const parentKeys = findParentKeys(menuOptions.value, selectedKey.value);
  expandedKeys.value = parentKeys;
}

// 监听路由变化
watch(
  () => route.name,
  () => {
    // 根据当前路由更新选中的菜单项
    if (route.name) {
      selectedKey.value = route.name as string;
    }
    updateExpandedKeys();
  },
  { immediate: true }
);

// 监听菜单折叠状态变化（仅垂直模式）
watch(
  () => siderCollapse.value,
  () => {
    updateExpandedKeys();
  }
);

// 菜单选择处理
const handleMenuSelect = (key: string) => {
  // 只在移动端垂直菜单模式下才在选择菜单后自动折叠侧边栏
  if (isMobile.value && actualMode.value === 'vertical') {
    appStore.setSiderCollapse(true);
  }

  // 跳转到对应路由
  routerPushByKey(key);
};

// 处理展开键变化
const handleExpandedKeysUpdate = (keys: string[]) => {
  expandedKeys.value = keys;
  emit('update:expandedKeys', keys);
};
</script>

<template>
  <NMenu
    v-model:expanded-keys="expandedKeys"
    :value="selectedKey"
    :mode="actualMode"
    :collapsed="siderCollapse && actualMode === 'vertical'"
    :collapsed-width="themeStore.sider.collapsedWidth"
    :collapsed-icon-size="22"
    :options="menuOptions"
    :inverted="inverted"
    :indent="18"
    :responsive="responsive"
    @update:value="handleMenuSelect"
    @update:expanded-keys="handleExpandedKeysUpdate"
  />
</template>

<style scoped>
/* 可以添加一些自定义样式 */
</style>
