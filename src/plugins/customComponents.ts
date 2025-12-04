import type { App } from 'vue'
import LocalLogo from '@/components/custom/LocalLogo.vue'

// 通过 unplugin-icons 自动导入的组件不需要在这里手动注册
// 本文件仅用于注册非自动导入的自定义组件

export default {
  install(app: App) {
    // 注册本地 Logo 组件
    app.component('IconLocalLogo', LocalLogo)
  }
}