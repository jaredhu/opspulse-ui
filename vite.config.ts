import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
// 移除unplugin-icons插件，使用本地图标库
// import Icons from 'unplugin-icons/vite'
// import IconsResolver from 'unplugin-icons/resolver'
// 导入 UnoCSS 插件
import UnoCSS from 'unocss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    // UnoCSS 插件
    UnoCSS(),
    // 自动导入组件
    Components({
      resolvers: [
        NaiveUiResolver()
        // 移除IconsResolver
        // IconsResolver({
        //   prefix: 'icon' // 自动导入Icon组件时的前缀，默认为i
        // })
      ],
      // 指定组件位置，默认是src/components
      dirs: ['src/components'],
      // 组件的有效文件扩展名
      extensions: ['vue', 'ts', 'js'],
      // 搜索子目录
      deep: true,
      // 允许子目录作为组件的命名空间前缀
      directoryAsNamespace: false,
      // 忽略命名文件开头的特定组件
      globalNamespaces: [],
      // 自动导入指令
      directives: true,
      // 解析include字符串或正则表达式
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      // 生成类型声明文件的路径
      dts: true
    })
    // 移除图标自动导入插件
    // Icons({
    //   // 自动安装图标库
    //   autoInstall: true,
    //   // 默认前缀
    //   defaultClass: 'inline-block align-middle',
    //   // 编译方式
    //   compiler: 'vue3',
    //   // JSX支持
    //   jsx: 'react'
    // })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8082',
        changeOrigin: true,
        // 不需要重写路径，保持/api前缀
        rewrite: (path) => path
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            // 将大的第三方库单独打包
            if (id.includes('naive-ui')) {
              return 'naive-ui';
            }
            if (id.includes('echarts')) {
              return 'echarts';
            }
            if (id.includes('monaco-editor')) {
              return 'monaco-editor';
            }
            // 将其他node_modules打包到vendors
            return 'vendors';
          }
        }
      }
    }
  }
})