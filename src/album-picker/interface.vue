<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import { TImmichAlbum } from '../types'
    import { fuzzy, fetchAlbums } from '../helpers'
    import ImmichAlbum from '../immich-album.vue'

    const props = defineProps<{
        value: string | null
        url?: string
        placeholder?: string
        disabled?: boolean
        nonEditable?: boolean
        direction?: string
    }>()

    const emit = defineEmits<{
        (e: 'input', value: string | null): void
    }>()

    const loading = ref<boolean>(false)
    const albums = ref<TImmichAlbum[]>([])
    const displayValue = ref('')
    const currentAlbum = ref<TImmichAlbum | null>()
    const results = ref<TImmichAlbum[]>([])
    const menuOpen = ref(false)

    onMounted(async () => {
        loading.value = true

        const fetchedAlbums = await fetchAlbums()

        albums.value = fetchedAlbums
        results.value = fetchedAlbums

        loading.value = false

        if (props.value) {
            const selected = albums.value.find((a) => a.id === props.value)

            if (selected) {
                displayValue.value = selected.albumName
                currentAlbum.value = selected
            }
        }
    })

    const search = (value: string | null) => {
        results.value = albums.value.filter((album) => {
            if (value === album.id) {
                return true
            }

            return fuzzy(value?.toLowerCase() || '', album.albumName.toLowerCase() || '')
        })
    }

    const emitValue = (album: TImmichAlbum) => {
        displayValue.value = album.albumName
        currentAlbum.value = album

        emit('input', album.id)
    }

    const unsetValue = () => {
        displayValue.value = ''
        currentAlbum.value = null

        emit('input', null)
    }

    const onValueChange = (value: string) => {
        search(value)

        menuOpen.value = !!value && !!results.value.length
    }

    const onFocus = (event: Event) => {
        const target = event.currentTarget as HTMLInputElement

        search(target.value)
        menuOpen.value = true
    }

    const onBlur = () => {
        displayValue.value = currentAlbum.value?.albumName ?? ''
    }
</script>

<template>
    <VSkeletonLoader v-if="loading" />
    <VMenu
        v-else
        v-model="menuOpen"
        attached
        :disabled="disabled"
    >
        <template #activator>
            <VInput
                v-if="!currentAlbum"
                v-model="displayValue"
                :placeholder="placeholder"
                :disabled="disabled"
                :non-editable="nonEditable"
                :dir="direction"
                @focus="onFocus"
                @blur="onBlur"
                @update:model-value="onValueChange"
            />
            <ImmichAlbum
                v-else
                :album="currentAlbum"
                :remove="unsetValue"
            />
        </template>

        <VList v-if="results.length">
            <VListItem
                v-for="result of results"
                :key="result.id"
                clickable
                @click="() => emitValue(result)"
            >
                <VListItemContent>
                    <ImmichAlbum :album="result" />
                </VListItemContent>
            </VListItem>
        </VList>
    </VMenu>
</template>
