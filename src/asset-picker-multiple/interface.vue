<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import { fetchAsset, fetchAssets } from '../helpers'
    import { TImmichAlbum, TImmichAsset } from '../types'
    import ImmichAsset from '../immich-asset.vue'
    import { debounce } from 'lodash'
    import ImmichAlbum from '../immich-album.vue'
    import Draggable from 'vuedraggable'

    const props = defineProps<{
        value: string[] | null
        disabled: boolean
    }>()

    const emit = defineEmits<{
        (e: 'input', value: string[] | null): void
    }>()

    const loading = ref<boolean>(false)
    const results = ref<TImmichAsset[]>([])
    const selected = ref<TImmichAsset[]>([])
    const query = ref('')
    const menuOpen = ref(false)
    const maxWidth = ref(0)
    const root = ref<HTMLDivElement>()

    const selectAsset = (asset: TImmichAsset) => {
        if (selected.value.find((a) => a.id === asset.id)) {
            return
        }

        selected.value.push(asset)
        emitIds()
    }

    const onResize = () => {
        maxWidth.value = root.value?.clientWidth ?? 0
    }

    onMounted(async () => {
        loading.value = true

        results.value = await fetchAssets()

        if (props.value) {
            selected.value = (await Promise.all(props.value
                .map(async (val) => await fetchAsset(val))))
                .filter((asset) => typeof asset !== 'undefined')
        }

        loading.value = false

        onResize()
    })

    const search = async () => {
        results.value = await fetchAssets(query.value)
    }

    const debouncedSearch = debounce(search, 250)

    const onValueChange = async () => {
        await debouncedSearch()

        menuOpen.value = true
    }

    window.addEventListener('resize', onResize)

    const removeAsset = (asset: TImmichAsset) => {
        selected.value = selected.value.filter((a) => a.id !== asset.id)
        emitIds()
    }

    const emitIds = () => {
        emit('input', [...selected.value.map((asset) => asset.id)])
    }

    const onSort = (newOrder: TImmichAsset[]) => {
        selected.value = newOrder
        emitIds()
    }
</script>

<template>
    <div
        ref="root"
        class="immich-picker"
    >
        <div v-if="loading">
            Loading Immich assets...
        </div>
        <div v-else>
            <div v-if="selected.length">
                <Draggable
                    v-if="results.length"
                    v-model="selected"
                    tag="ul"
                    class="items"
                    item-key="id"
                    handle=".drag-handle"
                    @update:model-value="onSort"
                >
                    <template #item="{ element }">
                        <li class="item-container">
                            <ImmichAsset
                                :asset="element"
                                type="selected-multiple"
                                allow-drag
                                :width="maxWidth / 4"
                                :remove="() => removeAsset(element)"
                            />
                        </li>
                    </template>
                </Draggable>
            </div>
            <VMenu
                v-model="menuOpen"
                attached
                :disabled="disabled"
            >
                <template #activator>
                    <VInput
                        ref="inputRef"
                        v-model="query"
                        :disabled="disabled"
                        @focus="onValueChange"
                        @update:model-value="onValueChange"
                    />
                </template>
                <VList
                    v-if="results.length"
                    :style="{
                        maxWidth: `${maxWidth}px`
                    }"
                >
                    <VListItem
                        v-for="result of results"
                        :key="result.id"
                        clickable
                        @click="() => selectAsset(result)"
                    >
                        <VListItemContent>
                            <ImmichAsset
                                :asset="result"
                                type="result"
                                :width="maxWidth / 4"
                            />
                        </VListItemContent>
                    </VListItem>
                </VList>
            </VMenu>
        </div>
    </div>
</template>

<style scoped>
.v-list {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 0;
}

.v-list-item {
    flex: 0 1 auto;
    width: auto;
}

.items {
    display: flex;
    flex-direction: column;
    list-style: none;
    padding: 0 0 12px;
    gap: 12px;
}
</style>

