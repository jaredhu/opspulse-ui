import { defineConfig } from 'unocss'
import presetWind3 from '@unocss/preset-wind3'
import presetAdmin from './src/plugins/unocss/preset-sa'
import transformerDirectives from '@unocss/transformer-directives'
import transformerVariantGroup from '@unocss/transformer-variant-group'

export default defineConfig({
  // 内容配置
  content: {
    pipeline: {
      exclude: ['node_modules', 'dist']
    }
  },
  // 添加预设
  presets: [
    presetWind3(), // 移除 { dark: 'class' } 配置，避免与Naive UI冲突
    presetAdmin()
  ],
  // 主题配置
  theme: {
    colors: {
      // 可以扩展或覆盖默认颜色
    },
    fontSize: {
      'icon-xs': '0.875rem',
      'icon-small': '1rem',
      icon: '1.125rem',
      'icon-large': '1.5rem',
      'icon-xl': '2rem'
    }
    // 其他主题配置
  },
  // 快捷方式
  shortcuts: {
    'card-wrapper': 'rd-8px shadow-sm',
  },
  // 转换器
  transformers: [
    transformerDirectives(),
    transformerVariantGroup()
  ]
})
