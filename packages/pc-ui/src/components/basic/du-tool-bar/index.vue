<template>
    <div class="du-tool-bar">
        <div class="left-panel">
            <slot name="left"></slot>
        </div>
        <div class="right-panel">
            <slot name="right"></slot>
            <du-button
                v-if="props.refreshable" :icon="Refresh" type="primary" text
                @click="() => emits('refresh')"></du-button>
            <du-button
                v-if="props.uploadable" :icon="Upload" type="primary" text
                @click="() => emits('upload')"></du-button>
            <du-button
                v-if="props.downloadable" :icon="Download" type="primary" text
                @click="() => emits('download')"></du-button>
            <du-button
                v-if="props.operable" :icon="Operation" type="primary" text
                @click="() => emits('operate')"></du-button>
            <du-button
                v-if="props.printable" :icon="Printer" type="primary" text
                @click="() => emits('print')"></du-button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { Upload, Refresh, Download, Operation, Printer } from '@element-plus/icons-vue'
import DuButton from '@/components/basic/du-button'
import type { DuToolBarProps, DuToolBarEmit } from './index'

defineOptions({ name: 'DuToolBar' })

const props = withDefaults(defineProps<DuToolBarProps>(), {
    refreshable: true,
    uploadable: false,
    downloadable: false,
    operable: true,
    printable: false,
})

const emits = defineEmits<DuToolBarEmit>();
</script>

<style scoped lang="scss">
.du-tool-bar {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    gap: 16px;

    .left-panel {
        flex: 1 1 0;
    }

    .right-panel {
        flex: 0 0 auto;
    }
}
</style>
