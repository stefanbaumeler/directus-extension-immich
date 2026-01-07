<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import { fetchAsset, fetchAssets } from '../helpers'
    import { TImmichAsset } from '../types'
    import ImmichAsset from '../immich-asset.vue'
    import { debounce } from 'lodash'

    const props = defineProps<{
        value: string | null
        disabled: boolean
    }>()

    const emit = defineEmits<{
        (e: 'input', value: string | null): void
    }>()

    const loading = ref<boolean>(false)
    const results = ref<TImmichAsset[]>([])
    const selected = ref<TImmichAsset | null>()
    const query = ref('')
    const menuOpen = ref(false)
    const maxWidth = ref(0)
    const root = ref<HTMLDivElement>()

    const selectAsset = (asset: TImmichAsset) => {
        selected.value = asset
        menuOpen.value = false
        emit('input', asset.id)
    }

    const onResize = () => {
        maxWidth.value = root.value?.clientWidth ?? 0
    }

    onMounted(async () => {
        loading.value = true

        results.value = await fetchAssets()

        if (props.value) {
            selected.value = await fetchAsset(props.value)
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

    const unsetValue = () => {
        selected.value = null

        emit('input', null)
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
            <div v-if="selected">
                <ImmichAsset
                    :asset="selected"
                    type="selected"
                    :width="maxWidth"
                    :remove="unsetValue"
                />
            </div>
            <div v-else>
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
</style>
