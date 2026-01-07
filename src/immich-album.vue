<script setup lang="ts">
    import { TImmichAlbum } from './types'

    defineProps<{
        album: TImmichAlbum
        allowDrag?: boolean
        remove?: () => void
    }>()
</script>

<template>
    <div :class="`item${typeof remove !== 'undefined' ? ' display' : ''}`">
        <div class="container">
            <VIcon
                v-if="allowDrag"
                class="drag-handle"
                draggable="true"
                left
                name="drag_handle"
                @click.stop
            />
            <img
                class="thumb"
                :src="`/immich/assets/${album.albumThumbnailAssetId}/thumbnail`"
                alt=""
            >
            <div class="content">
                <span class="title">{{ album.albumName }}</span>
                <span class="details">{{ album.assetCount }} items</span>
            </div>
        </div>
        <div class="actions">
            <VRemove
                v-if="typeof remove !== 'undefined'"
                class="remove"
                deselect
                @action="remove"
            />
        </div>
    </div>
</template>

<style scoped>
.item {
    display: flex;
    gap: 10px;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.item.display {
    border: var(--theme--border-width) solid var(--theme--border-color-subdued);
    border-radius: 6px;
    padding: 12px;
}

.container {
    display: flex;
    align-items: center;
    gap: 10px;
}

.thumb {
    aspect-ratio: 4 / 3;
    width: 80px;
    object-fit: cover;
}

.content {
    display: flex;
    flex-direction: column;
}

.title {
    font-weight: bold;
}

.actions {
    color: var(--theme--form--field--input--foreground-subdued);
}

.remove {
    margin-left: auto;
}

.drag-handle {
    cursor: grab;
}

.drag-handle:active {
    cursor: grabbing;
}
</style>
