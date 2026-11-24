import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import qiankun from 'vite-plugin-qiankun'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/micro-apps/system-app/' : '/', //考虑后端微服务静态资源地址
  plugins: [
    vue(),
    qiankun('system-app', { useDevMode: true }),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia', 'vue-i18n', '@vueuse/core'],
      // 工作区依赖会解析到真实路径，排除打包产物，避免重复注入导入。
      exclude: [/[\\/]node_modules[\\/]/, /[\\/]\.git[\\/]/, /[\\/]dist[\\/]/],

      // 自动生成类型声明，提供 TS 检查和编辑器提示
      dts: 'src/auto-imports.d.ts',
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: 'readonly',
      },
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    })
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "~": fileURLToPath(new URL(".", import.meta.url))
    }
  },
  server: {
    port: 5175,
    headers: {
      'Access-Control-Allow-Origin': '*' //开发跨域，qiankun必须
    },
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8080",
        changeOrigin: true
      }
    }
  }
}));
