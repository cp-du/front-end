<template>
     <div class="box">
          <div v-for="item in 3" :key="item" class="item"></div>
     </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.box {
     width: 1010px;
     display: grid;
     grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
     gap: 16px;

     .item {
          height: 100px;
          background-color: var(--el-color-primary);
          border-radius: 8px;
     }
}
</style>