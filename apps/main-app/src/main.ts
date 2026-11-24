import { createApp, nextTick, createRenderer, h } from 'vue'
import App from './App.vue'
import { router, setupRouter } from './routers/index.ts';
import { setupStore } from './stores/index.ts';

import { setupMicroApps } from './micro-apps/index.ts';
import { installDynamicRoutes } from "./routers/dynamic.ts";
import type { MenuNode } from "@du/typings";

import "@du/pc-ui/dist/pc-ui.css";
import { install } from '@du/pc-ui'
import { store } from '@du/utils'
import { setupLocale } from "@/locale"

import './style.scss'



async function bootstrap() {
    const app = createApp(App);

    install(app)
    const menus = store.getStorage<MenuNode[]>('menus') || []

    // 1. 先注册动态路由
    installDynamicRoutes(router, menus);

    // 2. 安装 Router 和 Pinia
    await setupStore(app);
    await setupRouter(app);
    await setupLocale(app);

    // 3. 挂载主应用
    app.mount("#app");

    // 4. 等待初始路由和异步路由组件加载完成
    await router.isReady();
    await nextTick();

    // 5. 此时 #sub-container 已经存在，再启动 qiankun
    setupMicroApps(menus);
}

void bootstrap();
