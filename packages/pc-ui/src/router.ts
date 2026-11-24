import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import type { Component } from 'vue'

// import: 'default' 让加载函数直接返回 Vue 组件
const components = import.meta.glob<Component>(
    './components/**/demo.vue',
    { import: 'default' },
)
export const compRoutes: RouteRecordRaw[] = Object.entries(components).map(
    ([file, component]) => {
        const path = file
            .replace('./components/', '/components/')
            .replace('/demo.vue', '')

        const group = path.split('/')[2]

        const configPath = `./components/${group}/.properties`

        const configs = import.meta.glob(`./components/*/.properties`, {
            query: '?raw',
            import: 'default',
            eager: true,
        })

        const groupName = configs[configPath] || "其他"
        
        return {
            path,
            name: path.split('/').pop(),
            component,
            meta: {
                group: groupName,
                hidden: true
            }   
        }
    },
)

export const routes = [
    {
        path: '/',
        name: 'home',
        component: () => import('@/views/home/index.vue'),
        meta: {
            hidden: true,
            name: '首页'
        }
    },
    {
        path: '/guide',
        name: 'guide',
        component: () => import('@/views/home/index.vue'),
        meta: {
            name: '指南'
        }
    },
    {
        path: '/components',
        name: 'components',
        component: () => import('@/views/components/index.vue'),
        meta: {
            name: '组件'
        },
        redirect: compRoutes[0].path,
        children: compRoutes
    },
]


export const router = createRouter({
    history: createWebHistory(),
    routes
});

