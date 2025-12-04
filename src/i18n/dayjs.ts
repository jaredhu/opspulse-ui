import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import 'dayjs/locale/en';

// dayjs插件
import localeData from 'dayjs/plugin/localeData';
import localizedFormat from 'dayjs/plugin/localizedFormat';

// 扩展dayjs插件
dayjs.extend(localeData);
dayjs.extend(localizedFormat);

/**
 * 设置dayjs语言
 * @param lang 语言代码
 */
export function setDayjsLocale(lang: 'zh-CN' | 'en-US' = 'zh-CN') {
  // dayjs的语言代码映射
  const dayjsLocaleMap: Record<string, string> = {
    'zh-CN': 'zh-cn',
    'en-US': 'en'
  };
  
  const locale = dayjsLocaleMap[lang] || 'zh-cn';
  dayjs.locale(locale);
}

export default dayjs;