<script setup lang="ts">
    import { TImmichAsset } from './types'
    import { ref } from 'vue'

    const props = defineProps<{
        asset: TImmichAsset
        width: number
        allowDrag?: boolean
        remove?: () => void
        type: 'result' | 'selected' | 'selected-multiple'
    }>()

    const img = ref<HTMLImageElement>()
    const isDisplay = ref(typeof props.remove !== 'undefined')

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) {
            return `${bytes} B`
        }

        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(2)} kB`
        }

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
    }

    const size = ref<string>(formatFileSize(props.asset.exifInfo?.fileSizeInByte))
</script>

<template>
    <div
        :class="`item ${type}${type === 'selected' ? ' display' : ''}`"
        :style="{
            width: type === 'selected-multiple' ? '' : `${width - (type === 'selected' ? 0 : 16)}px`,
            height: type === 'selected-multiple' ? '' : `${(width - (type === 'selected' ? 0 : 16)) / 4 * 3}px`
        }"
    >
        <div class="container">
            <VIcon
                v-if="allowDrag"
                class="drag-handle"
                draggable="true"
                left
                name="drag_handle"
                @click.stop
            />
            <div class="image-container">
                <img
                    ref="img"
                    class="thumb"
                    :src="`/immich/assets/${asset.id}/thumbnail${isDisplay ? '?size=preview' : ''}`"
                    alt=""
                >
                <div
                    v-if="type === 'selected'"
                    class="shadow"
                />
                <div
                    v-if="isDisplay"
                    class="actions"
                >
                    <VButton
                        v-if="type === 'selected'"
                        icon
                        rounded
                        tooltip="Download"
                        :download="`${asset.originalFileName}`"
                        :href="`/immich/assets/${asset.id}/original`"
                    >
                        <VIcon name="download" />
                    </VButton>
                    <a
                        v-else
                        v-tooltip="'Download'"
                        class="download"
                        :download="`${asset.originalFileName}`"
                        :href="`/immich/assets/${asset.id}/original`"
                    >
                        <VIcon name="download" />
                    </a>
                    <VButton
                        v-if="type === 'selected'"
                        icon
                        class="remove"
                        rounded
                        tooltip="Deselect"
                        @click="remove"
                    >
                        <VIcon name="close" />
                    </VButton>
                    <VRemove
                        v-else
                        class="remove"
                        deselect
                        @action="remove"
                    />
                </div>
            </div>
            <div
                v-if="isDisplay"
                class="info"
            >
                <div class="title">
                    {{ asset.originalFileName }}
                </div>
                <div class="meta">
                    <span v-if="asset.exifInfo">{{ asset.exifInfo.exifImageWidth }}x{{ asset.exifInfo.exifImageHeight }} •</span>
                    <span v-if="asset.exifInfo">&nbsp;{{ size }} • </span>
                    {{ asset.originalMimeType }}
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.item {
    --v-button-background-color: #FFFFFF;
    --v-button-background-color-hover: #FFFFFF;
    --v-button-color-hover: var(--theme--form--field--input--foreground);

    display: flex;
    gap: 10px;
    justify-content: space-between;
    align-items: center;
    width: 25%;
    box-sizing: border-box;
    position: relative;

    &:hover {
        border: 2px solid var(--primary);
    }
}

.item.selected {
    border-radius: 6px;
    overflow: hidden;
    box-sizing: border-box;

    &:hover {
        border-width: 0;
    }
}

.item.selected-multiple {
    width: 100%;
    border: var(--theme--border-width) solid var(--theme--border-color-subdued);
    border-radius: 6px;
    padding: 12px;
}

.image-container {
    position: relative;
}

.download:hover {
    color: white;
    transition: color var(--fast) var(--transition)
}

.selected-multiple .image-container {
    display: contents;
}

.container {
    display: flex;
    align-items: center;
    gap: 10px;
}

.selected-multiple .container {
    width: 100%;
}

.thumb {
    object-fit: cover;
    width: 100%;
    height: 100%;
    aspect-ratio: 4 / 3;
    flex-shrink: 0;
}

.selected-multiple .thumb {
    width: 80px;
}

.content {
    display: flex;
    flex-direction: column;
}

.title {
    overflow-wrap: break-word;
}

.selected-multiple .title {
    font-weight: bold;
}

.actions {
    position: absolute;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    display: flex;
    gap: 12px;
}

.selected-multiple .actions {
    position: static;
    order: 1;
    translate: 0 0;
    color: var(--theme--form--field--input--foreground-subdued);
    gap: 4px;
}

.actions > * {
    translate: 0 10px;
    opacity: 0;
    transition: var(--medium) var(--transition);
    transition-property: opacity, translate;
    transition-delay: calc((sibling-index() - 1) * 25ms);
}

.container:hover .actions > *,
.selected-multiple .actions > * {
    translate: 0 0;
    opacity: 1;
}

.remove {
    background-color: white;
    --v-button-color-hover: var(--theme--danger);
}

.shadow {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    inline-size: 100%;
    block-size: 40px;
    overflow: hidden;
    background: linear-gradient(180deg, #26323800, #26323840);
    transition: block-size var(--fast) var(--transition);
}

.container:hover .shadow {
    block-size: 100%;
    background: linear-gradient(180deg, #26323800, #26323880);
}

.drag-handle {
    cursor: grab;

    :deep(.button) {
        cursor: grab;
    }
}

.drag-handle:active {
    cursor: grabbing;

    :deep(.button) {
        cursor: grabbing;
    }
}

.info {
    position: absolute;
    left: 0;
    bottom: 0;
    padding: 8px 12px;
    box-sizing: border-box;
}

.selected-multiple .info {
    padding: 8px 0;
    position: static;
    width: 100%;
}

.meta {
    color: #ffffffbf;
    block-size: 20px;
    max-block-size: 0;
    overflow: hidden;
    transition: max-block-size var(--fast) var(--transition);
    overflow-wrap: break-word;
}

.container:hover .meta {
    max-block-size: 20px;
}

.selected-multiple .meta,
.selected-multiple:hover .meta {
    max-block-size: none;
    block-size: auto;
}
</style>
