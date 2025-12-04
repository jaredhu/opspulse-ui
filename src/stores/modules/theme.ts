import { computed, effectScope, onScopeDispose, ref, toRefs, watch } from 'vue';
import type { Ref } from 'vue';
import { useEventListener, usePreferredColorScheme } from '@vueuse/core';
import { defineStore } from 'pinia';
import { localStg } from '@/utils/storage';
import { SetupStoreId } from '@/constants/app';
import {
  initThemeSettings,
  toggleAuxiliaryColorModes
} from '@/theme/shared';
import type { App } from '@/types/app';
import type { UnionKey } from '@/types/theme';

/** 主题存储 */
export const useThemeStore = defineStore(SetupStoreId.Theme, () => {
  const scope = effectScope();
  const osTheme = usePreferredColorScheme();

  /** 主题设置 */
  const settings: Ref<App.Theme.ThemeSetting> = ref(initThemeSettings());

  /** 暗黑模式 */
  const darkMode = computed(() => {
    if (settings.value.themeScheme === 'auto') {
      return osTheme.value === 'dark';
    }
    return settings.value.themeScheme === 'dark';
  });

  /** 主题颜色 */
  const themeColors = computed(() => {
    const { themeColor, otherColor, isInfoFollowPrimary } = settings.value;
    return {
      primary: themeColor,
      ...otherColor,
      info: isInfoFollowPrimary ? themeColor : otherColor.info
    };
  });

  /** NaiveUI主题 */
  const naiveTheme = computed(() => {
    // 简化实现，直接返回undefined，让Naive UI使用默认主题
    return undefined;
  });

  /** 重置存储 */
  function resetStore() {
    const themeStore = useThemeStore();
    themeStore.$reset();
  }

  /** 设置主题方案 */
  function setThemeScheme(themeScheme: UnionKey.ThemeScheme) {
    settings.value.themeScheme = themeScheme;
  }

  /** 切换主题方案 */
  function toggleThemeScheme() {
    const themeSchemes: UnionKey.ThemeScheme[] = ['light', 'dark', 'auto'];
    const index = themeSchemes.findIndex(item => item === settings.value.themeScheme);
    const nextIndex = index === themeSchemes.length - 1 ? 0 : index + 1;
    setThemeScheme(themeSchemes[nextIndex]);
  }

  /** 更新主题颜色 */
  function updateThemeColors(key: App.Theme.ThemeColorKey, color: string) {
    if (key === 'primary') {
      settings.value.themeColor = color;
    } else {
      settings.value.otherColor[key] = color;
    }
  }

  /** 设置主题布局 */
  function setThemeLayout(mode: UnionKey.ThemeLayoutMode) {
    settings.value.layout.mode = mode;
  }

  // 监听器
  scope.run(() => {
    // 监听暗黑模式变化
    watch(
      darkMode,
      (val) => {
        console.log('暗黑模式变化:', val);
        localStg.set('darkMode', val);
      },
      { immediate: true }
    );

    // 监听辅助颜色模式变化
    watch(
      [() => settings.value.grayscale, () => settings.value.colourWeakness],
      ([grayscale, colourWeakness]) => {
        toggleAuxiliaryColorModes(grayscale, colourWeakness);
      },
      { immediate: true }
    );

    // 监听主题颜色变化
    watch(
      themeColors,
      (val) => {
        localStg.set('themeColor', val.primary);
      },
      { immediate: true }
    );
    
    // 监听主题方案变化
    watch(
      () => settings.value.themeScheme,
      () => {
        const isDark = darkMode.value;
        console.log('主题方案变化:', settings.value.themeScheme, '暗黑模式:', isDark);
        localStg.set('darkMode', isDark);
      },
      { immediate: true }
    );
  });

  // 作用域销毁时清理
  onScopeDispose(() => {
    scope.stop();
  });

  return {
    ...toRefs(settings.value),
    darkMode,
    themeColors,
    naiveTheme,
    resetStore,
    setThemeScheme,
    toggleThemeScheme,
    updateThemeColors,
    setThemeLayout
  };
});