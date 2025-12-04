import type { MenuItem } from '@/types/menu'

export type { MenuItem }
export const localMenuData: MenuItem[] = [
  {
    id: '1',
    name: '首页',
    icon: 'ion:home-outline',
    path: '/',
    routeName: 'home',
    component: 'HomeView',
    order: 1
  },
  {
    id: '6',
    name: '标签管理',
    icon: 'ion:pricetags-outline',
    path: '/tag-management',
    routeName: 'TagManagement',
    component: 'TagManagementView',
    order: 6
  },
  {
    id: '7',
    name: '资源管理',
    icon: 'ion:server-outline',
    path: '/resource-management',
    routeName: 'ResourceManagement',
    component: 'resource-management/Index',
    order: 7,
    children: [
      {
        id: '7-1',
        name: '资源列表',
        path: '/resource-management/list',
        routeName: 'ResourceList',
        component: 'resource-management/ResourceList',
        order: 1
      },
      {
        id: '7-2',
        name: '资源详情',
        path: '/resource-management/detail/:id',
        routeName: 'ResourceDetail',
        component: 'resource-management/ResourceDetail',
        order: 2
      },
      {
        id: '7-3',
        name: 'CMDB映射配置',
        path: '/resource-management/mapping-config',
        routeName: 'MappingConfig',
        component: 'resource-management/MappingConfig',
        order: 3
      },
      {
        id: '7-4',
        name: '凭据模板',
        path: '/resource-management/auth-templates',
        routeName: 'AuthTemplates',
        component: 'resource-management/AuthTemplates',
        order: 4
      }
    ]
  }
]