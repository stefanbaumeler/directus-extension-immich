<script setup lang="ts">
    import { ref, onMounted, watch } from 'vue'
    import { TImmichAlbum } from '../types'
    import { fuzzy, fetchAlbums } from '../helpers'
    import ImmichAlbum from '../immich-album.vue'
    import Draggable from 'vuedraggable'

    const props = defineProps<{
        value: string[] | null
        url?: string
        placeholder?: string
        disabled?: boolean
        nonEditable?: boolean
        direction?: string
    }>()

    const emit = defineEmits<{
        (e: 'input', value: string[] | null): void
    }>()

    const loading = ref(false)
    const albums = ref<TImmichAlbum[]>([])
    const results = ref<TImmichAlbum[]>([])

    const inputRef = ref<HTMLInputElement>()
    const selectedAlbums = ref<TImmichAlbum[]>([])
    const menuOpen = ref(false)
    const query = ref<string>('')

    const updateSelected = () => {
        if (Array.isArray(props.value) && albums.value.length) {
            selectedAlbums.value = [...props.value].map((id) => albums.value.find((album) => album.id === id) as TImmichAlbum)
        }
    }

    watch(() => props.value, updateSelected)
    watch(albums, updateSelected)

    onMounted(async () => {
        loading.value = true

        const fetchedAlbums = await fetchAlbums()

        albums.value = fetchedAlbums
        results.value = fetchedAlbums
        loading.value = false
    })

    const search = () => {
        results.value = albums.value.filter((album) => {
            if (selectedAlbums.value.find((a) => a.id === album.id)) {
                return false
            }

            return fuzzy(query.value?.toLowerCase() ?? '', album.albumName.toLowerCase())
        })
    }

    const selectAlbum = (album: TImmichAlbum) => {
        if (selectedAlbums.value.find((a) => a.id === album.id)) {
            return
        }

        selectedAlbums.value.push(album)
        emitIds()
        query.value = ''
        search()

        setTimeout(() => {
            inputRef.value?.$el.querySelector('input')?.focus()
            menuOpen.value = true
        }, 1)
    }

    const removeAlbum = (album: TImmichAlbum) => {
        selectedAlbums.value = selectedAlbums.value.filter((a) => a.id !== album.id)
        emitIds()
    }

    const onValueChange = () => {
        search()
        menuOpen.value = true
    }

    const onBlur = () => {
        query.value = ''
    }

    const onSort = (newOrder: TImmichAlbum[]) => {
        selectedAlbums.value = newOrder
        emitIds()
    }

    const emitIds = () => {
        emit('input', [...selectedAlbums.value.map((album) => album.id)])
    }

</script>

<template>
    <VSkeletonLoader v-if="loading" />
    <div v-else>
        <Draggable
            v-model="selectedAlbums"
            tag="ul"
            class="albums"
            item-key="id"
            handle=".drag-handle"
            @update:model-value="onSort"
        >
            <template #item="{ element }">
                <li>
                    <ImmichAlbum
                        :album="element"
                        :allow-drag="true"
                        :remove="() => removeAlbum(element)"
                    />
                </li>
            </template>
        </Draggable>
        <VMenu
            v-model="menuOpen"
            attached
            :disabled="disabled"
        >
            <template #activator>
                <VInput
                    ref="inputRef"
                    v-model="query"
                    :placeholder="placeholder"
                    :disabled="disabled"
                    :non-editable="nonEditable"
                    :dir="direction"
                    @focus="onValueChange"
                    @update:model-value="onValueChange"
                    @blur="onBlur"
                />
            </template>

            <VList v-if="results.length">
                <VListItem
                    v-for="result of results"
                    :key="result.id"
                    clickable
                    @click="() => selectAlbum(result)"
                >
                    <VListItemContent>
                        <ImmichAlbum :album="result" />
                    </VListItemContent>
                </VListItem>
            </VList>
        </VMenu>
    </div>
</template>

<style scoped>
.albums {
    display: flex;
    flex-direction: column;
    gap: 8px;
    list-style: none;
    margin: 0 0 8px;
    padding: 0;
}
</style>
