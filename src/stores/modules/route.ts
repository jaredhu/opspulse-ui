import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { localMenuData, type MenuItem } from '@/data/menuData';
import type { MenuOption } from 'naive-ui';
import { $t } from '@/i18n';
import { renderIcon } from '@/utils/icon';

export const useRouteStore = defineStore('route', () => {
  // 缓存路由列表
  const cacheRoutes = ref<string[]>([]);
  
  // 排除缓存路由列表
  const excludeCacheRoutes = ref<string[]>([]);
  
  // 菜单数据
  const menus = ref<MenuOption[]>([]);

  // 将菜单数据转换为Naive UI菜单选项
  const convertMenuDataToOptions = (menuData: MenuItem[]): MenuOption[] => {
    // 按照order字段排序
    const sortedMenuItems = [...menuData].sort((a, b) => {
      const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    });

    console.log('转换菜单数据:', sortedMenuItems);

    return sortedMenuItems.map(item => {
      const option: MenuOption = {
        label: () => $t(item.i18nKey || item.name), // 优先使用i18nKey，否则使用name
        key: item.routeName || item.id // 优先使用routeName，否则使用id
      };
      
      // 添加路径
      if (item.path) {
        option.path = item.path;
      }
      
      // 添加图标
      if (item.icon) {
        option.icon = renderIcon(item.icon);
      }
      
      // 添加子菜单
      if (item.children && item.children.length > 0) {
        option.children = convertMenuDataToOptions(item.children);
      }
      
      console.log('生成菜单项:', option);
      console.log('菜单项原始数据:', item);
      return option;
    });
  };

  function resetRouteCache() {
    // Reset route cache implementation
    cacheRoutes.value = [];
    excludeCacheRoutes.value = [];
  }

  function updateGlobalMenusByLocale() {
    // Update global menus by locale implementation
    console.log('更新全局菜单，原始数据:', localMenuData);
    menus.value = convertMenuDataToOptions(localMenuData);
    console.log('更新后的菜单数据:', menus.value);
  }

  // 初始化菜单数据
  updateGlobalMenusByLocale();

  return {
    cacheRoutes,
    excludeCacheRoutes,
    menus, // 返回响应式引用而不是静态值
    resetRouteCache,
    updateGlobalMenusByLocale
  };
});