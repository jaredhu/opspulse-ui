<script setup lang="ts">
import { ref, watch, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { NBreadcrumb, NBreadcrumbItem, NIcon } from 'naive-ui';
import { localMenuData, type MenuItem } from '@/data/menuData';
import { useThemeStore } from '@/stores/modules/theme';
import { useAppStore } from '@/stores/modules/app';

defineOptions({ name: 'GlobalBreadcrumb' });

const route = useRoute();
const router = useRouter();
const { t, locale } = useI18n();
const themeStore = useThemeStore();
const appStore = useAppStore();

// 获取布局模式
const layoutMode = inject<'side' | 'top'>('layoutMode', 'side');

// 面包屑数据
const breadcrumbs = ref<Array<{ 
  label: string; 
  path?: string; 
  icon?: string 
}>>([]);

// 图标映射 - 使用本地图标库
const iconMap: Record<string, string> = {
  'home': 'ion:home-outline',
  'dashboard': 'ion:grid-outline',
  'document': 'ion:document-text-outline',
  'settings': 'ion:settings-outline',
  'user': 'ion:person-outline',
  'team': 'ion:people-outline',
  'profile': 'ion:person-circle-outline',
  'message': 'ion:chatbubbles-outline',
  'notification': 'ion:notifications-outline',
  'lock': 'ion:lock-closed-outline',
  'code': 'ion:code-outline',
  'tool': 'ion:hammer-outline',
  'file-tray': 'ion:file-tray-outline',
  'bar-chart': 'ion:bar-chart-outline',
  'pie-chart': 'ion:pie-chart-outline',
  'list': 'ion:list-outline',
  'layers': 'ion:layers-outline',
  'apps': 'ion:apps-outline',
  'cloud': 'ion:cloud-outline',
  'server': 'ion:server-outline',
  'terminal': 'ion:terminal-outline',
  'git-branch': 'ion:git-branch-outline',
  'bug': 'ion:bug-outline',
  'help': 'ion:help-circle-outline',
  'information': 'ion:information-circle-outline',
  'warning': 'ion:warning-outline',
  'alert': 'ion:alert-outline',
  'tag': 'ion:pricetags-outline',
  'tags': 'ion:pricetags-outline'
};

// 查找菜单项
const findMenuItem = (items: MenuItem[], path: string): MenuItem | undefined => {
  for (const item of items) {
    if (item.path === path) {
      return item;
    }
    if (item.children) {
      const found = findMenuItem(item.children, path);
      if (found) {
        return found;
      }
    }
  }
  return undefined;
};

// 获取面包屑路径
const getBreadcrumbPath = (currentPath: string): Array<{ 
  label: string; 
  path?: string; 
  icon?: string 
}> => {
  const path: Array<{ 
    label: string; 
    path?: string; 
    icon?: string 
  }> = [];
  
  // 查找当前路由对应的菜单项
  const menuItem = findMenuItem(localMenuData, currentPath);
  if (menuItem) {
    // 构建从根到当前菜单项的路径
    const buildPath = (items: MenuItem[], targetPath: string): MenuItem[] => {
      for (const item of items) {
        if (item.path === targetPath) {
          return [item];
        }
        if (item.children) {
          const childPath = buildPath(item.children, targetPath);
          if (childPath.length > 0) {
            return [item, ...childPath];
          }
        }
      }
      return [];
    };
    
    // 获取完整路径
    const fullPath = buildPath(localMenuData, currentPath);
    
    fullPath.forEach(item => {
      const iconComponent = item.icon && iconMap[item.icon] ? iconMap[item.icon] : undefined;
      path.push({
        label: t(item.i18nKey || item.name),
        path: item.path,
        icon: iconComponent
      });
    });
  } else {
    // 如果没有找到对应的菜单项，使用路由名称作为面包屑
    const routeName = route.name as string || '';
    if (routeName) {
      path.push({
        label: t(`nav.${routeName}`) || routeName,
        path: currentPath
      });
    }
  }
  
  return path;
};

// 更新面包屑
const updateBreadcrumbs = () => {
  breadcrumbs.value = getBreadcrumbPath(route.path);
};

// 监听路由变化
watch(
  () => route.path,
  () => {
    updateBreadcrumbs();
  },
  { immediate: true }
);

// 监听语言变化
watch(
  () => locale.value,
  () => {
    updateBreadcrumbs();
  }
);

// 监听布局模式变化
watch(
  () => themeStore.layout.mode,
  () => {
    updateBreadcrumbs();
  }
);
</script>

<template>
  <div class="h-full flex items-center overflow-x-hidden flex-shrink-0">
    <n-breadcrumb>
      <n-breadcrumb-item
        v-for="(item, index) in breadcrumbs"
        :key="index"
        :clickable="!!item.path && index < breadcrumbs.length - 1"
        @click="item.path && index < breadcrumbs.length - 1 && router.push(item.path)"
      >
        <!-- 使用SvgIcon组件显示图标 -->
        <SvgIcon 
          v-if="item.icon" 
          :icon="item.icon" 
          :size="16" 
          style="margin-right: 4px; vertical-align: middle;"
        />
        {{ item.label }}
      </n-breadcrumb-item>
    </n-breadcrumb>
  </div>
</template>

<style scoped>
.n-breadcrumb {
  line-height: 1.5;
  white-space: nowrap; /* 防止面包屑换行 */
}
</style>