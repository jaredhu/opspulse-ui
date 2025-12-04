import { type RouteRecordRaw, type RouteMeta } from 'vue-router';
import { localMenuData } from '@/data/menuData';
import type { MenuItem } from '@/types/menu';
import type { UnionKey } from '@/types/theme';

// 使用 import.meta.glob 预加载所有视图组件
const views = import.meta.glob('../views/**/*.vue');

/**
 * 动态导入组件
 * @param componentPath 组件路径
 * @returns 组件导入函数
 */
function dynamicImportComponent(componentPath: string): (() => Promise<any>) | null {
  // 使用 Vite 的 import.meta.glob 功能
  try {
    // 现在componentPath是简单的组件名称，如"HomeView"
    if (componentPath) {
      console.log('导入组件:', componentPath);
      // 构造完整的组件路径
      const fullPath = `../views/${componentPath}.vue`;
      console.log('完整组件路径:', fullPath);

      // 检查该路径是否在预加载的视图中
      if (views[fullPath]) {
        return views[fullPath];
      } else {
        console.warn(`找不到组件: ${fullPath}`);
        return null;
      }
    }
    return null;
  } catch (error) {
    console.warn(`组件导入失败: ${componentPath}`, error);
    return null;
  }
}

/**
 * 递归处理菜单数据，生成路由配置
 * @param menuItems 菜单数据
 * @returns 路由配置数组
 */
function generateRoutesFromMenu(menuItems: MenuItem[]): RouteRecordRaw[] {
  // 按照order字段排序
  const sortedMenuItems = [...menuItems].sort((a, b) => {
    const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
    return orderA - orderB;
  });

  const routes: RouteRecordRaw[] = [];

  for (const item of sortedMenuItems) {
    // 检查菜单项类型
    const isDirectory = item.type === 'directory';
    const hasChildren = item.children && item.children.length > 0;
    const hasRouteName = !!item.routeName;

    // 根据菜单类型和属性决定如何处理
    if (isDirectory) {
      // 目录类型：不生成路由，仅作为导航容器
      // 但如果有子菜单，需要递归处理子菜单
      if (hasChildren) {
        const childRoutes = generateRoutesFromMenu(item.children || []);
        routes.push(...childRoutes);
      }
    } else {
      // 菜单类型：需要生成路由
      if (!hasRouteName) {
        // 没有路由名称的菜单项不生成路由
        if (hasChildren) {
          // 但如果有子菜单，需要递归处理子菜单
          const childRoutes = generateRoutesFromMenu(item.children || []);
          routes.push(...childRoutes);
        }
        continue;
      }

      // 有路由名称的菜单项需要生成路由
      console.log('处理菜单项:', item.name, '是否有子菜单:', hasChildren);
      if (hasChildren) {
        // 有子菜单的一级菜单，使用布局组件
        let layoutComponent: (() => Promise<any>) | null = null;
        const layoutType = item.layout || 'base';

        if (layoutType === 'base') {
          layoutComponent = () => import('@/layouts/naive-layout/index.vue');
        } else if (layoutType === 'blank') {
          layoutComponent = () => import('@/layouts/blank-layout/index.vue');
        }

        if (!layoutComponent) {
          console.warn(`找不到布局组件: ${layoutType}`);
          continue;
        }

        // 获取对应的组件（如果有的话）
        let component: (() => Promise<any>) | null = null;
        if (item.component) {
          component = dynamicImportComponent(item.component);
        }

        // 创建父级路由（使用布局组件或指定组件）
        const route: RouteRecordRaw = {
          path: item.path || `/${item.routeName}`,
          name: item.routeName,
          component: component || layoutComponent,
          meta: {
            title: item.name,
            icon: item.icon,
            i18nKey: item.i18nKey || `route.${item.routeName}`,
            constant: false,
            layout: item.layout || 'base'
          },
          children: [],
          redirect: {}
        };

        // 递归生成子路由
        console.log('开始递归生成子路由，父级菜单:', item.name);
        const childRoutes = generateRoutesFromMenu(item.children || []);
        console.log('生成的子路由:', childRoutes);
        route.children = childRoutes.map(childRoute => {
          // 移除子路由的布局设置，使用父级布局
          if (childRoute.meta) {
            delete (childRoute.meta as any).layout;
          }
          return childRoute;
        });

        // 为父级路由添加重定向到第一个子路由
        if (childRoutes.length > 0 && childRoutes[0].name) {
          (route.redirect as any) = { name: childRoutes[0].name };
        }

        routes.push(route);
      } else {
        // 没有子菜单的叶子节点，直接生成路由
        // 获取对应的组件
        let component: (() => Promise<any>) | null = null;

        // 如果菜单项定义了组件路径，动态导入该组件
        if (item.component) {
          component = dynamicImportComponent(item.component);
        }

        if (!component) {
          console.warn(`找不到路由组件: ${item.routeName} (${item.component})`);
          continue;
        }

        // 创建路由元信息
        const meta: Partial<RouteMeta> = {
          title: item.name,
          icon: item.icon,
          i18nKey: item.i18nKey || `route.${item.routeName}`,
          constant: false, // 菜单路由默认不是常量路由
          layout: item.layout || 'base' // 使用菜单项指定的布局或默认使用基础布局
        };

        console.log(`路由 ${item.routeName} 的元信息:`, meta);

        // 创建路由配置
        const route: RouteRecordRaw = {
          path: item.path || `/${item.routeName}`, // 直接使用菜单数据中定义的路径
          name: item.routeName,
          component: component,
          meta: meta,
          children: []
        };

        routes.push(route);
      }
    }
  }

  return routes;
}

/**
 * 生成路由配置
 * 当前使用本地菜单数据，将来会通过API从后端数据库获取菜单数据
 * @returns 路由配置数组
 */
export function generateRoutes(): RouteRecordRaw[] {
  // 生成菜单路由
  const menuRoutes = generateRoutesFromMenu(localMenuData);

  // 特殊处理：确保只有一个首页路由
  // 检查是否已经有首页路由，如果没有则不过滤
  const homeRouteExists = menuRoutes.some(route => route.name === 'home');
  console.log('首页路由是否存在:', homeRouteExists);
  const filteredMenuRoutes = homeRouteExists ? menuRoutes : menuRoutes;
    
  // 常量路由（不需要菜单显示的路由）
  const constantRoutes: RouteRecordRaw[] = [
    // 404页面
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/layouts/blank-layout/index.vue'),
      meta: {
        title: '404',
        constant: true,
        layout: 'blank'
      }
    }
  ];
    
  // 合并菜单路由和常量路由
  const routes = [...filteredMenuRoutes, ...constantRoutes];

  // 在开发环境中打印生成的路由信息
  if (import.meta.env.DEV) {
    console.log('根据menuData.ts生成的路由配置:', routes);
    // 特别检查首页路由
    const homeRoute = routes.find(route => route.name === 'home');
    console.log('首页路由配置:', homeRoute);
  }

  return routes;
}

/**
 * 路由路径转换器
 * @param routeName 路由名称
 * @param routePath 路由路径
 * @returns 转换后的路由路径
 */
export function routePathTransformer(routeName: string, routePath: string): string {
  // 特殊路由路径处理
  if (routeName === 'login') {
    const modules: UnionKey.LoginModule[] = ['pwd-login', 'code-login', 'register', 'reset-pwd', 'bind-wechat'];
    const moduleReg = modules.join('|');
    return `/login/:module(${moduleReg})?`;
  }

  // 首页路由特殊处理
  if (routeName === 'home') {
    return '/';
  }

  return routePath;
}

/**
 * 路由元信息生成器
 * @param routeName 路由名称
 * @returns 路由元信息
 */
export function onRouteMetaGen(routeName: string): Partial<RouteMeta> {
  const constantRoutes = ['login', '403', '404', '500'];

  const meta: Partial<RouteMeta> = {
    title: routeName,
    i18nKey: `route.${routeName}` as any,
    layout: 'base'
  };

  if (constantRoutes.includes(routeName)) {
    meta.constant = true;
    meta.layout = 'blank';
  }

  // 通过路由名称查找菜单项并使用其元信息
  function findMenuItemByRouteName(items: MenuItem[], name: string): MenuItem | null {
    for (const item of items) {
      if (item.routeName === name) {
        return item;
      }
      if (item.children) {
        const found = findMenuItemByRouteName(item.children, name);
        if (found) {
          return found;
        }
      }
    }
    return null;
  }

  const menuItem = findMenuItemByRouteName(localMenuData, routeName);
  if (menuItem) {
    meta.title = menuItem.name;
    if (menuItem.i18nKey) {
      meta.i18nKey = menuItem.i18nKey;
    }
    if (menuItem.icon) {
      meta.icon = menuItem.icon;
    }
  }

  return meta;
}
