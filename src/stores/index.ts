import type { App } from 'vue';
import { createPinia } from 'pinia';
import { useAppStore } from './modules/app';
import { useThemeStore } from './modules/theme';
import { useRouteStore } from './modules/route';
import { useTabStore } from './modules/tab/index';

const pinia = createPinia();

export function setupStore(app: App) {
  app.use(pinia);
}

export { useAppStore, useThemeStore, useRouteStore, useTabStore };