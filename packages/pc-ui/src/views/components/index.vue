<template>
     <div class="comp">
          <aside>
               <section v-for="item in groupRoutes" :key="item.title">
                    <div class="group-title">{{ item.title }}</div>
                    <ul class="comp-list">
                         <li v-for="route in item.routes" :key="route.path" :class="['comp-item', {'is-active': $route.path === route.path}]" @click="() => $router.push(route.path)">{{ route.meta?.title ||
                              route.name }}</li>
                    </ul>
               </section>
          </aside>
          <main><router-view></router-view></main>
     </div>

</template>

<script setup lang="ts">
import { compRoutes } from '@/router'


type GroupRoute = {
     title: string,
     routes: typeof compRoutes[number][]
}
const groupRoutes = compRoutes.reduce((acc, route) => {
     const group: string = route.meta?.group as string || "其他"
     if (!acc.some(item => item.title === group)) {
          acc.push({ title: group, routes: [] })
     }
     acc.find(item => item.title === group)!.routes.push(route)
     return acc
}, [] as GroupRoute[])

</script>

<style scoped lang="scss">
.comp {
     height: 100%;
     display: flex;
     margin: 0 48px;
     gap: 78px;

     aside {
          width: 238px;
          overflow-y: auto;
          padding: 24px 0;

          section {
               margin-bottom: 24px;

               &:last-child {
                    margin-bottom: 0;
               }
          }

          .group-title {
               font-size: 16px;
               font-weight: 700;
               margin-bottom: 8px;
               line-height: 24px;


          }

          .comp-list {
               .comp-item {
                    padding: 10px 16px;
                    line-height: 1.5;
                    font-size: 13px;
                    cursor: pointer;
                    &.is-active {
                         background-color: var(--el-color-primary-light-9);
                         color: var(--el-color-primary);
                         border-radius: 8px;
                    }
                    &:hover {
                       color: var(--el-color-primary);  
                    }
               }
          }
     }
}
</style>