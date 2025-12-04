import type { App } from 'vue';
import { createRouter, createWebHistory } from 'vue-router'
import { generateRoutes, routePathTransformer, onRouteMetaGen } from './routeGenerator'

// 生成路由配置
const routes = generateRoutes()

// 应用路由路径转换和元信息生成
routes.forEach(route => {
  if (route.name && typeof route.name === 'string') {
    // 应用路由路径转换
    const originalPath = route.path;
    route.path = routePathTransformer(route.name, route.path);
    
    // 应用路由元信息生成
    const generatedMeta = onRouteMetaGen(route.name);
    if (route.meta) {
      Object.assign(route.meta, generatedMeta);
    } else {
      route.meta = generatedMeta;
    }
    
    // 在开发环境中打印路由转换信息
    if (import.meta.env.DEV) {
      console.log(`路由 ${route.name}: 路径从 "${originalPath}" 转换为 "${route.path}"`);
      console.log(`路由 ${route.name}: 元信息`, route.meta);
    }
  }
});

// 特别确保首页路由配置正确
const homeRoute = routes.find(route => route.name === 'home');
if (homeRoute) {
  console.log('确认首页路由配置:', homeRoute);
} else {
  console.error('首页路由未找到!');
}

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 添加路由守卫来确保标签页正确同步
router.beforeEach((to, from, next) => {
  console.log('路由跳转:', { from: from.fullPath, to: to.fullPath });
  // 启动加载进度条
  if (window.$loadingBar) {
    window.$loadingBar.start();
  }
  next();
});

router.afterEach((to, from) => {
  console.log('路由跳转完成:', { from: from.fullPath, to: to.fullPath });
  // 完成加载进度条
  if (window.$loadingBar) {
    window.$loadingBar.finish();
  }
});

export function setupRouter(app: App) {
  app.use(router);
}

// 导出路由相关工具函数
export { routePathTransformer, onRouteMetaGen }

export default router