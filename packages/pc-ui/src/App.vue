<template>
    <DuProvider
        app-code="system" app-name="系统管理" :size="globalStore.size" :locale="globalStore.locale"
        :theme="globalStore.theme" :set-size="globalStore.setSize" :set-locale="globalStore.setLocale"
        :set-theme="globalStore.setTheme">
        <header>
            <div class="logo">
                {{ pkg.name }}
                <el-tag>{{ pkg.version }}</el-tag>
            </div>
            <div class="right-part">
                <ul class="menus">
                    <li
                        v-for="m in menus" :key="m.name" :class="['menu-item', { 'is-active': activeRoute(m.path) }]"
                        @click="() => handleSelect(m.path)">{{ m.meta?.name || m.name }}</li>
                </ul>
                <toggle-theme></toggle-theme>
                <toggle-language></toggle-language>
            </div>
        </header>
        <main>
            <router-view></router-view>
        </main>
    </DuProvider>

</template>

<script setup lang="ts">
import pkg from '../package.json'
import { routes } from './router'
const route = useRoute()
const router = useRouter()

const menus = computed(() => {
    return routes.filter(r => !r.meta?.hidden)
})

import { useGlobalStore } from "./stores";

const globalStore = useGlobalStore();

// const activeRoute = computed(() => {
//     return route.path.match;
// });

function activeRoute(path: string) {
    return route.path.includes(path);
}

function handleSelect(index: string) {
    router.push(index)
}
</script>

<style scoped lang="scss">
:global(#app) {
    display: flex;
    flex-direction: column;
}

header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--el-border-color);
    padding: 0 16px;

    .logo {
        display: flex;
        align-items: center;
        gap: var(--space-4);
        font-size: 22px;
    }

    .right-part {
        flex: 0 1 auto;
        width: auto;
        min-width: 0;
        display: flex;
        align-items: center;

        .menus {
            display: flex;

            .menu-item {
                padding: 0 var(--space-4);
                line-height: 54px;
                border-bottom: 2px solid transparent;
                font-size: 14px;
                font-weight: 500;
                cursor: pointer;

                &.is-active {
                    border-bottom-color: var(--color-primary);
                    color: var(--color-primary);
                }

                &:hover {
                    color: var(--color-primary);
                }
            }
        }

        &::v-deep(.el-button) {
            margin-left: 0;
        }
    }
}
main {
    flex: 1;
    min-height: 0;
}
</style>