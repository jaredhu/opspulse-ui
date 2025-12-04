export namespace App {
  /** I18n namespace */
  namespace I18n {
    /** Language type */
    type LangType = 'zh-CN' | 'en-US';
    
    /** I18n key */
    type I18nKey = string;

    /** Language option */
    interface LangOption {
      /** Language label */
      label: string;
      /** Language key */
      key: LangType;
    }
  }

  /** Theme namespace */
  namespace Theme {
    /** Theme setting */
    interface ThemeSetting {
      /** Theme scheme */
      themeScheme: UnionKey.ThemeScheme;
      /** grayscale mode */
      grayscale: boolean;
      /** colourWeakness mode */
      colourWeakness: boolean;
      /** Theme color */
      themeColor: string;
      /** Other color */
      otherColor: OtherColor;
      /** Whether info color is followed by the primary color */
      isInfoFollowPrimary: boolean;
      /** Layout */
      layout: {
        /** Layout mode */
        mode: UnionKey.ThemeLayoutMode;
        /** Scroll mode */
        scrollMode: UnionKey.ThemeScrollMode;
        /** Whether to reverse the horizontal mix */
        reverseHorizontalMix: boolean;
      };
      /** Page */
      page: {
        /** Whether to animate the page */
        animate: boolean;
        /** Page animate mode */
        animateMode: UnionKey.ThemePageAnimateMode;
      };
      /** Header */
      header: {
        /** Header height */
        height: number;
        /** Header breadcrumb */
        breadcrumb: {
          /** Whether to show the breadcrumb */
          visible: boolean;
          /** Whether to show the breadcrumb icon */
          showIcon: boolean;
        };
        /** Multilingual */
        multilingual: {
          /** Whether to show the multilingual */
          visible: boolean;
        };
        /** Global search */
        globalSearch: {
          /** Whether to show the global search */
          visible: boolean;
        };
      };
      /** Tab */
      tab: {
        /** Whether to show the tab */
        visible: boolean;
        /** Tab height */
        height: number;
        /** Tab mode */
        mode: UnionKey.ThemeTabMode;
        /** Whether to enable tab drag */
        draggable: boolean;
        /** Whether to enable tab droppable */
        droppable: boolean;
      };
      /** Fixed header and tab */
      fixedHeaderAndTab: boolean;
      /** Sider */
      sider: {
        /** Inverted sider */
        inverted: boolean;
        /** Sider width */
        width: number;
        /** Sider collapsed width */
        collapsedWidth: number;
        /** Mix sider width */
        mixWidth: number;
        /** Mix sider collapsed width */
        mixCollapsedWidth: number;
        /** Mix sider child menu width */
        mixChildMenuWidth: number;
      };
      /** Footer */
      footer: {
        /** Whether to show the footer */
        visible: boolean;
        /** Whether fixed the footer */
        fixed: boolean;
        /** Footer height */
        height: number;
        /** Whether float the footer to the right */
        right: boolean;
      };
      /** Watermark */
      watermark: {
        /** Whether to show the watermark */
        visible: boolean;
        /** Watermark text */
        text: string;
        /** Whether to enable user name in watermark */
        enableUserName: boolean;
      };
      /** Token */
      tokens: {
        light: BaseToken;
        dark?: BaseToken;
      };
      /** Whether to recommend color */
      recommendColor: boolean;
      /** Reset cache strategy */
      resetCacheStrategy: UnionKey.ResetCacheStrategy;
    }

    /** Theme color */
    interface ThemeColor {
      /** Primary color */
      primary: string;
      /** Info color */
      info: string;
      /** Success color */
      success: string;
      /** Warning color */
      warning: string;
      /** Error color */
      error: string;
    }

    /** Other color */
    interface OtherColor {
      /** Info color */
      info: string;
      /** Success color */
      success: string;
      /** Warning color */
      warning: string;
      /** Error color */
      error: string;
    }

    /** Base token */
    interface BaseToken {
      colors: Record<string, string>;
      boxShadow: Record<string, string>;
    }

    /** Theme token CSS vars */
    interface ThemeTokenCSSVars {
      colors: Record<string, string>;
      boxShadow: Record<string, string>;
    }

    /** Theme palette color */
    interface ThemePaletteColor {
      [key: string]: string;
    }

    /** Theme color key */
    type ThemeColorKey = keyof ThemeColor;

    /** Theme setting key */
    type ThemeSettingKey = keyof ThemeSetting;
  }
}