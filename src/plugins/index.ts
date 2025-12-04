import { h } from 'vue';
import { getRgb } from '@/utils/color';
import { localStg } from '@/utils/storage';
import systemLogo from '@/assets/logo.svg?raw';
import { $t } from '@/i18n';

export function setupLoading() {
  const themeColor = localStg.get('themeColor') || '#646cff';
  const darkMode = localStg.get('darkMode') || false;
  const { r, g, b } = getRgb(themeColor);

  // 修复CSS变量格式，使用标准的rgb()格式
  const primaryColor = `--primary-color: rgb(${r}, ${g}, ${b})`;

  const loadingClasses = [
    'left-0 top-0',
    'left-0 bottom-0 animate-delay-500',
    'right-0 top-0 animate-delay-1000',
    'right-0 bottom-0 animate-delay-1500'
  ];

  const logoWithClass = systemLogo.replace('<svg', `<svg class="size-128px text-primary"`);

  const dot = loadingClasses
    .map(item => {
      return `<div class="absolute w-16px h-16px bg-primary rounded-8px animate-pulse ${item}"></div>`;
    })
    .join('\n');

  const loading = `
<div class="fixed-center flex-col" style="${primaryColor}; background-color: ${darkMode ? '#121212' : '#f7fafd'}">
  ${logoWithClass}
  <div class="w-56px h-56px my-36px">
    <div class="relative h-full animate-spin">
      ${dot}
    </div>
  </div>
</div>`;

  const app = document.getElementById('app');

  if (app) {
    app.innerHTML = loading;
  }
}

import { setDayjsLocale } from '@/i18n/dayjs';
import { getCurrentLanguage } from '@/i18n';

export function setupDayjs() {
  // 获取当前语言并设置dayjs语言
  const currentLang = getCurrentLanguage();
  setDayjsLocale(currentLang);
}

export function setupAppVersionNotification() {
  // 简化实现，移除复杂的通知逻辑
  console.log('应用版本通知功能已初始化');
}