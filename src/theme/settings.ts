import type { App } from '@/types/app';
import type { UnionKey } from '@/types/theme';

/** 默认主题设置 */
export const themeSettings: App.Theme.ThemeSetting = {
  themeScheme: 'light',
  grayscale: false,
  colourWeakness: false,
  themeColor: '#316c72',
  otherColor: {
    info: '#2080f0',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d'
  },
  isInfoFollowPrimary: true,
  layout: {
    mode: 'vertical',
    scrollMode: 'content',
    reverseHorizontalMix: false
  },
  page: {
    animate: true,
    animateMode: 'fade-slide'
  },
  header: {
    height: 56,
    breadcrumb: {
      visible: true,
      showIcon: true
    },
    multilingual: {
      visible: true
    },
    globalSearch: {
      visible: true
    }
  },
  tab: {
    visible: true,
    height: 48,
    mode: 'chrome',
    draggable: true,
    droppable: true
  },
  fixedHeaderAndTab: true,
  sider: {
    inverted: false,
    width: 220,
    collapsedWidth: 64,
    mixWidth: 80,
    mixCollapsedWidth: 48,
    mixChildMenuWidth: 200
  },
  footer: {
    visible: true,
    fixed: false,
    height: 48,
    right: false
  },
  watermark: {
    visible: true,
    text: 'BNMT Job Executor',
    enableUserName: false
  },
  tokens: {
    light: {
      colors: {
        'container': 'rgb(255, 255, 255)',
        'layout': 'rgb(247, 250, 253)',
        'inverted': 'rgb(0, 20, 40)',
        'base-text': 'rgb(31, 31, 31)'
      },
      boxShadow: {
        'header': '0 1px 2px rgb(0, 21, 41, 0.05)',
        ' sider': '2px 0 8px 0 rgb(29, 35, 41, 0.05)',
        ' tab': '0 1px 2px rgb(0, 21, 41, 0.05)'
      }
    },
    dark: {
      colors: {
        'container': 'rgb(28, 28, 28)',
        'layout': 'rgb(18, 18, 18)',
        'inverted': 'rgb(0, 20, 40)',
        'base-text': 'rgb(224, 224, 224)'
      },
      boxShadow: {
        'header': '0 1px 2px rgb(0, 0, 0, 0.5)',
        ' sider': '2px 0 8px 0 rgb(0, 0, 0, 0.5)',
        ' tab': '0 1px 2px rgb(0, 0, 0, 0.5)'
      }
    }
  },
  recommendColor: false,
  resetCacheStrategy: 'close'
};

/** 覆盖主题设置 */
export const overrideThemeSettings: Partial<App.Theme.ThemeSetting> = {
  resetCacheStrategy: 'refresh'
};