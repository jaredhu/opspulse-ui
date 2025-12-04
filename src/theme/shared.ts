import type { GlobalThemeOverrides } from 'naive-ui';
import { defu } from 'defu';
import { localStg } from '@/utils/storage';
import { overrideThemeSettings, themeSettings } from '@/theme/settings';
import type { App } from '@/types/app';

/** 初始化主题设置 */
export function initThemeSettings() {
  const isProd = import.meta.env.PROD;
  
  // 开发模式下使用默认设置
  if (!isProd) return themeSettings;

  // 生产模式下从本地存储获取设置
  const localSettings = localStg.get('themeSettings');
  let settings = defu(localSettings, themeSettings);

  // @ts-ignore: BUILD_TIME is a global constant injected by Vite
  const isOverride = localStg.get('overrideThemeFlag') === BUILD_TIME;

  if (!isOverride) {
    settings = defu(overrideThemeSettings, settings);
    // @ts-ignore: BUILD_TIME is a global constant injected by Vite
    localStg.set('overrideThemeFlag', BUILD_TIME);
  }

  return settings;
}

/** 获取NaiveUI主题 */
export function getNaiveTheme(colors: App.Theme.ThemeColor, recommended = false) {
  // 简化实现，直接返回undefined，让Naive UI使用默认主题
  return undefined as GlobalThemeOverrides | undefined;
}

/** 切换辅助颜色模式 */
export function toggleAuxiliaryColorModes(grayscaleMode = false, colourWeakness = false) {
  const htmlElement = document.documentElement;
  htmlElement.style.filter = [grayscaleMode ? 'grayscale(100%)' : '', colourWeakness ? 'invert(80%)' : '']
    .filter(Boolean)
    .join(' ');
}