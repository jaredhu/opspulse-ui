export namespace UnionKey {
  /** Theme scheme */
  type ThemeScheme = 'light' | 'dark' | 'auto';

  /** Login module */
  type LoginModule = 'pwd-login' | 'code-login' | 'register' | 'reset-pwd' | 'bind-wechat';

  /** Theme layout mode */
  type ThemeLayoutMode = 'vertical' | 'horizontal';

  /** Theme scroll mode */
  type ThemeScrollMode = 'wrapper' | 'content';

  /** Theme tab mode */
  type ThemeTabMode = 'chrome' | 'button';

  /** Theme page animate mode */
  type ThemePageAnimateMode = 'fade-slide' | 'fade' | 'fade-bottom' | 'fade-scale' | 'zoom-fade' | 'zoom-out' | 'none';

  /** Reset cache strategy */
  type ResetCacheStrategy = 'close' | 'refresh';
}