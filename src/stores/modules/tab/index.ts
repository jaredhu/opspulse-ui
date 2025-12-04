import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useRouter, type RouteLocationNormalized } from 'vue-router';
import { useAppStore } from '../app';
import { useI18n } from 'vue-i18n';
import { localMenuData, type MenuItem } from '@/data/menuData';
import { getTabIdByRoute, findMenuItemByRouteName, getDefaultHomeTab } from './shared';

export interface Tab {
  id: string;
  label: string;
  icon?: string;
  localIcon?: string;
  fullPath?: string;
  fixedIndex?: number | null;
  i18nKey?: string;
  newLabel?: string;
  oldLabel?: string;
}

export const useTabStore = defineStore('tab', () => {
  const router = useRouter();
  const appStore = useAppStore();
  const { t } = useI18n();
  
  const tabs = ref<Tab[]>([]);
  const activeTabId = ref<string>('');

  // 默认保留的标签页ID
  const retainTabs = ['home'];



  function isTabRetain(tabId: string) {
    return retainTabs.includes(tabId);
  }



  function initTabStore(route: RouteLocationNormalized) {
    console.log('初始化标签页存储，当前路由:', route);
    // 确保首页标签页始终存在
    ensureHomeTabExists();
    
    // 确保在下一个tick中添加标签页，以确保路由和国际化都已完全初始化
    setTimeout(() => {
      addTab(route);
      activeTabId.value = getTabIdByRoute(route);
      console.log('初始化后标签页数据:', tabs.value);
    }, 0);
  }

  // 确保首页标签页始终存在并且在第一个位置
  function ensureHomeTabExists() {
    const homeTabExists = tabs.value.some((tab: Tab) => tab.id === 'home');
    if (!homeTabExists) {
      // 使用共享函数获取默认首页标签页
      const defaultHomeTab = getDefaultHomeTab();
      // 确保首页标签页在第一个位置
      tabs.value.unshift(defaultHomeTab);
    } else {
      // 如果首页标签页已存在，确保它在第一个位置
      const homeTabIndex = tabs.value.findIndex((tab: Tab) => tab.id === 'home');
      if (homeTabIndex > 0) {
        const homeTab = tabs.value.splice(homeTabIndex, 1)[0];
        tabs.value.unshift(homeTab);
      }
    }
  }

  function addTab(route: RouteLocationNormalized) {
    const tabId = getTabIdByRoute(route);
    console.log('添加标签页，路由信息:', route);
    
    // 如果标签页已存在，则激活它
    if (tabs.value.some((tab: Tab) => tab.id === tabId)) {
      console.log('标签页已存在，激活它:', tabId);
      activeTabId.value = tabId;
      return;
    }
    
    // 添加新标签页
    let label = route.path;
    let icon = route.meta?.icon as string | undefined;
    const localIcon = route.meta?.localIcon as string | undefined;
    
    // 通过路由名称查找对应的菜单项
    const menuItem = findMenuItemByRouteName(tabId);
    if (menuItem) {
      // 使用菜单项的名称作为标签页标题
      if (menuItem.i18nKey) {
        const i18nLabel = t(menuItem.i18nKey, { default: menuItem.name });
        label = i18nLabel;
      } else {
        label = menuItem.name;
      }
      
      // 使用菜单项的图标
      if (menuItem.icon && !icon) {
        icon = menuItem.icon;
      }
    } else if (route.meta?.title) {
      label = route.meta.title as string;
    } else if (route.name) {
      // 尝试使用国际化键
      const i18nKey = `page.${route.name as string}`;
      const i18nLabel = t(i18nKey, { default: '' });
      console.log('尝试获取国际化标签:', i18nKey, '结果:', i18nLabel);
      if (i18nLabel && i18nLabel !== i18nKey) {
        label = i18nLabel;
      } else {
        // 如果没有找到国际化文本，尝试使用导航键
        const navKey = `nav.${route.name as string}`;
        const navLabel = t(navKey, { default: '' });
        if (navLabel && navLabel !== navKey) {
          label = navLabel;
        } else {
          // 如果没有找到国际化文本，使用路由名称
          label = route.name as string;
        }
      }
    }
    
    console.log('标签页信息:', { id: tabId, label, icon, localIcon });
    
    // 如果是首页标签页，确保它在第一个位置
    if (tabId === 'home') {
      // 移除可能存在的旧首页标签页
      const existingHomeIndex = tabs.value.findIndex((tab: Tab) => tab.id === 'home');
      if (existingHomeIndex >= 0) {
        tabs.value.splice(existingHomeIndex, 1);
      }
      // 将首页标签页添加到第一个位置
      tabs.value.unshift({
        id: tabId,
        label: label,
        icon: icon,
        localIcon: localIcon
      });
    } else {
      // 非首页标签页添加到末尾
      tabs.value.push({
        id: tabId,
        label: label,
        icon: icon,
        localIcon: localIcon
      });
    }
    
    activeTabId.value = tabId;
    console.log('添加标签页后:', tabs.value);
  }

  function switchRouteByTab(tab: Tab) {
    activeTabId.value = tab.id;
    router.push({ name: tab.id });
  }

  function removeTab(tabId: string) {
    // 首页标签页不能被移除
    if (isTabRetain(tabId)) return;
    
    const index = tabs.value.findIndex((tab: Tab) => tab.id === tabId);
    if (index === -1) return;
    
    tabs.value.splice(index, 1);
    
    // 如果关闭的是当前激活的标签页，切换到相邻标签页
    if (activeTabId.value === tabId) {
      if (tabs.value.length > 0) {
        const nextIndex = Math.min(index, tabs.value.length - 1);
        const nextTab = tabs.value[nextIndex];
        switchRouteByTab(nextTab);
      } else {
        // 如果没有标签页了，回到首页
        router.push('/');
      }
    }
  }

  function clearTabs(excludeTabIds: string[] = []) {
    const tabsToKeep = tabs.value.filter((tab: Tab) => 
      isTabRetain(tab.id) || excludeTabIds.includes(tab.id)
    );
    
    tabs.value = tabsToKeep;
    
    // 确保首页标签页始终在第一个位置
    const homeTabIndex = tabs.value.findIndex((tab: Tab) => tab.id === 'home');
    if (homeTabIndex > 0) {
      const homeTab = tabs.value.splice(homeTabIndex, 1)[0];
      tabs.value.unshift(homeTab);
    }
    
    // 如果当前激活的标签页被关闭了，切换到保留的标签页
    if (!tabs.value.some((tab: Tab) => tab.id === activeTabId.value)) {
      const homeTab = tabs.value.find((tab: Tab) => tab.id === 'home');
      if (homeTab) {
        switchRouteByTab(homeTab);
      } else if (tabs.value.length > 0) {
        switchRouteByTab(tabs.value[0]);
      } else {
        router.push('/');
      }
    }
  }

  function clearLeftTabs(tabId: string) {
    const tabIndex = tabs.value.findIndex((tab: Tab) => tab.id === tabId);
    if (tabIndex === -1) return;
    
    const tabsToKeep = tabs.value.filter((tab: Tab, index: number) => 
      index >= tabIndex || isTabRetain(tab.id)
    );
    
    tabs.value = tabsToKeep;
    
    // 确保首页标签页始终在第一个位置
    const homeTabIndex = tabs.value.findIndex((tab: Tab) => tab.id === 'home');
    if (homeTabIndex > 0) {
      const homeTab = tabs.value.splice(homeTabIndex, 1)[0];
      tabs.value.unshift(homeTab);
    }
  }

  function clearRightTabs(tabId: string) {
    const tabIndex = tabs.value.findIndex((tab: Tab) => tab.id === tabId);
    if (tabIndex === -1) return;
    
    const tabsToKeep = tabs.value.filter((tab: Tab, index: number) => 
      index <= tabIndex || isTabRetain(tab.id)
    );
    
    tabs.value = tabsToKeep;
    
    // 确保首页标签页始终在第一个位置
    const homeTabIndex = tabs.value.findIndex((tab: Tab) => tab.id === 'home');
    if (homeTabIndex > 0) {
      const homeTab = tabs.value.splice(homeTabIndex, 1)[0];
      tabs.value.unshift(homeTab);
    }
  }

  function updateTabsByLocale() {
    console.log('updateTabsByLocale 被调用，当前语言:', appStore.locale);
    // 确保首页标签页始终存在
    ensureHomeTabExists();
    
    // 直接更新标签页的本地化信息
    tabs.value = tabs.value.map(tab => {
      // 通过路由名称查找对应的菜单项
      const menuItem = findMenuItemByRouteName(tab.id);
      if (menuItem && menuItem.i18nKey) {
        // 使用菜单项的国际化键获取翻译文本
        const i18nLabel = t(menuItem.i18nKey, { default: menuItem.name });
        return {
          ...tab,
          label: i18nLabel
        };
      } else if (tab.i18nKey) {
        // 使用标签页自身的国际化键
        const i18nLabel = t(tab.i18nKey, { default: tab.label });
        return {
          ...tab,
          label: i18nLabel
        };
      }
      return tab;
    });
    console.log('更新后的标签页:', tabs.value);
  }

  return {
    tabs,
    activeTabId,
    getTabIdByRoute,
    isTabRetain,
    initTabStore,
    addTab,
    switchRouteByTab,
    removeTab,
    clearTabs,
    clearLeftTabs,
    clearRightTabs,
    updateTabsByLocale
  };
});