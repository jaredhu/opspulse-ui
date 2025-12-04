import type { RouteLocationNormalized, RouteRecordRaw } from 'vue-router';
import { localMenuData, type MenuItem } from '@/data/menuData';
import type { Tab } from './index';


/**
 * 获取所有标签页
 * @param tabs 标签页数组
 * @param homeTab 首页标签页
 * @returns 所有标签页
 */
export function findMenuItemByRouteName(routeName: string): MenuItem | null {
  function search(items: MenuItem[]): MenuItem | null {
    for (const item of items) {
      if (item.routeName === routeName) {
        return item;
      }
      if (item.children) {
        const found = search(item.children);
        if (found) {
          return found;
        }
      }
    }
    return null;
  }
  return search(localMenuData);
}

/**
 * 通过所有路由提取标签页
 * @param routes 路由数组
 * @returns 标签页数组
 */
export function extractTabsByAllRoutes(routes: RouteRecordRaw[]): Tab[] {
  // 创建一个标签页数组，基于路由信息
  const tabs: Tab[] = routes
    .filter(route => route.name) // 只处理有名称的路由
    .map(route => {
      // 创建一个模拟的RouteLocationNormalized对象来使用getTabByRoute函数
      const mockRoute: RouteLocationNormalized = {
        name: route.name,
        path: route.path,
        meta: route.meta || {},
        // 其他属性使用默认值，因为我们只需要name、path和meta
        fullPath: route.path,
        hash: '',
        query: {},
        params: {},
        matched: [],
        redirectedFrom: undefined
      };
      
      return getTabByRoute(mockRoute);
    });

  return tabs;
}

/** 
 * Is fixed tab
 *
 * @param tab
 */
function isFixedTab(tab: Tab) {
  return tab.fixedIndex !== undefined && tab.fixedIndex !== null;
}

/** 
 * Update tabs label
 *
 * @param tabs
 */
function updateTabsLabel(tabs: Tab[]) {
  const updated = tabs.map(tab => ({
    ...tab,
    label: tab.newLabel || tab.oldLabel || tab.label
  }));

  return updated;
}

/**
 * 通过ID过滤标签页
 * @param tabs 标签页数组
 * @param ids 要过滤的ID数组
 * @returns 过滤后的标签页数组
 */
export function filterTabsByIds(tabs: Tab[], ids: string[]): Tab[] {
  return tabs.filter(tab => ids.includes(tab.id));
}

/**
 * 通过ID过滤标签页
 * @param tabId 标签页ID
 * @param tabs 标签页数组
 * @returns 过滤后的标签页数组
 */
export function filterTabsById(tabId: string, tabs: Tab[]): Tab[] {
  return tabs.filter(tab => tab.id !== tabId);
}

/**
 * 通过路由名称查找标签页
 * @param name 路由名称
 * @param tabs 标签页数组
 * @returns 找到的标签页或undefined
 */
export function findTabByRouteName(name: string, tabs: Tab[]): Tab | undefined {
  // 简化实现，实际项目中可能需要考虑multiTab的情况
  const tabId = name;
  const multiTabId = `${name}?`;

  return tabs.find(tab => tab.id === tabId || tab.id.startsWith(multiTabId));
}

/**
 * 获取所有标签页
 * @param tabs 标签页数组
 * @param homeTab 首页标签页
 * @returns 所有标签页
 */
export function getAllTabs(tabs: Tab[], homeTab?: Tab): Tab[] {
  if (!homeTab) {
    return [];
  }

  const filterHomeTabs = tabs.filter(tab => tab.id !== homeTab.id);

  const fixedTabs = filterHomeTabs.filter(isFixedTab).sort((a, b) => (a.fixedIndex || 0) - (b.fixedIndex || 0));

  const remainTabs = filterHomeTabs.filter(tab => !isFixedTab(tab));

  const allTabs = [homeTab, ...fixedTabs, ...remainTabs];

  return updateTabsLabel(allTabs);
}

/**
 * 获取默认首页标签页
 * @returns 默认首页标签页
 */
export function getDefaultHomeTab(): Tab {
  // 使用home作为路由名称
  const homeRouteName = 'home';
  
  // 简化实现，因为我们没有getRoutePath函数
  const homeRoutePath = '/';

  let homeTab: Tab = {
    id: homeRouteName,
    label: '首页',
    fullPath: homeRoutePath
  };

  // 查找首页菜单项以获取图标等信息
  const homeMenuItem = findMenuItemByRouteName(homeRouteName);
  if (homeMenuItem) {
    homeTab = {
      ...homeTab,
      icon: homeMenuItem.icon
    };
    
    // 如果菜单项有国际化键，使用国际化键，这样在updateTabsByLocale中可以正确翻译
    if (homeMenuItem.i18nKey) {
      homeTab = {
        ...homeTab,
        i18nKey: homeMenuItem.i18nKey
      };
    }
  }

  return homeTab;
}

/**
 * 获取固定标签页ID
 * @param tabs 标签页数组
 * @returns 固定标签页ID数组
 */
export function getFixedTabIds(tabs: Tab[]): string[] {
  const fixedTabs = getFixedTabs(tabs);

  return fixedTabs.map(tab => tab.id);
}

/**
 * 获取固定标签页
 * @param tabs 标签页数组
 * @returns 固定标签页数组
 */
export function getFixedTabs(tabs: Tab[]): Tab[] {
  return tabs.filter(isFixedTab);
}

/**
 * 通过路由获取标签页
 * @param route 路由对象
 * @returns 标签页
 */
export function getTabByRoute(route: RouteLocationNormalized): Tab {
  const { name, path, fullPath = path, meta } = route;

  const { title, i18nKey } = meta || {};

  // 获取图标信息
  const icon = meta?.icon as string | undefined;
  const localIcon = meta?.localIcon as string | undefined;

  // 使用国际化键或标题作为标签页标签
  const label = title as string || name as string || path;

  const tab: Tab = {
    id: name as string || path,
    label: label,
    fullPath: fullPath,
    icon: icon,
    localIcon: localIcon,
    i18nKey: i18nKey as string | undefined
  };

  return tab;
}

/**
 * 通过路由获取标签页ID
 * @param route 路由对象
 * @returns 标签页ID
 */
export function getTabIdByRoute(route: RouteLocationNormalized): string {
  return route.name as string || route.path;
}

/**
 * 检查标签页是否在标签页数组中
 * @param tabs 标签页数组
 * @param tabId 标签页ID
 * @returns 是否存在
 */
export function isTabInTabs(tabs: Tab[], tabId: string): boolean {
  return tabs.some(tab => tab.id === tabId);
}

/**
 * 通过国际化键更新标签页
 * @param tab 标签页
 * @returns 更新后的标签页
 */
export function updateTabByI18nKey(tab: Tab): Tab {
  // 由于$t函数不是响应式的，这里只是返回原始标签页
  // 实际的国际化更新应该在tab store中使用响应式的t函数完成
  return tab;
}

/**
 * 通过国际化键更新所有标签页
 * @param tabs 标签页数组
 * @returns 更新后的标签页数组
 */
export function updateTabsByI18nKey(tabs: Tab[]): Tab[] {
  return tabs.map(tab => updateTabByI18nKey(tab));
}
