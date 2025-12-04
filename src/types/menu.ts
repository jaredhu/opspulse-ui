export interface MenuItem {
  id: string; // 数据唯一标识，不具备业务意义
  name: string; // 菜单显示名称
  i18nKey?: string; // 国际化key
  routeName?: string; // 路由名称
  path?: string; // 路由路径
  icon?: string; // 图标
  layout?: 'base' | 'blank'; // 布局类型
  component?: string; // 界面视图组件路径
  order?: number; // 排序字段，数值越小越靠前
  type?: 'menu' | 'directory'; // 区分菜单项和目录项
  children?: MenuItem[];
}