import type { App } from 'vue';
import { createI18n } from 'vue-i18n';
import { localStg } from '@/utils/storage';
import zhCN from './locales/zh-CN.js';
import enUS from './locales/en-US.js';
import { setDayjsLocale } from './dayjs';

// 类型定义
export type MessageSchema = typeof zhCN;

// 创建i18n实例
const i18n = createI18n({
  legacy: false,
  locale: localStg.get('lang') || 'zh-CN',
  fallbackLocale: 'en',
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS
  }
});

/**
 * Setup plugin i18n
 * @param app
 */
export function setupI18n(app: App) {
  app.use(i18n);
}

export const $t = i18n.global.t;

export function setLanguage(lang: 'zh-CN' | 'en-US') {
  i18n.global.locale.value = lang;
  localStg.set('lang', lang);
  // 同时设置HTML lang属性
  document.documentElement.lang = lang;
  // 同步设置dayjs语言
  setDayjsLocale(lang);
}

// 获取当前语言
export function getCurrentLanguage(): 'zh-CN' | 'en-US' {
  return i18n.global.locale.value as 'zh-CN' | 'en-US';
}

// 添加一个函数来确保在组件挂载前国际化已经准备好
export function isI18nReady(): boolean {
  return !!i18n.global.locale.value;
}

export default i18n;