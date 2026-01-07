<script setup lang="ts">
    import { onMounted, ref } from 'vue'
    import { fetchAlbums } from '../helpers'

    const loading = ref<boolean>(false)
    const out = ref<string>('')
    const props = defineProps<{
        value: string | string[]
    }>()

    onMounted(async () => {
        const albums = await fetchAlbums()

        const ids = Array.isArray(props.value) ? props.value : [props.value]
        const albumNames = ids.map((id) => albums
            .find((album) => album.id === id)?.albumName)
            .filter((name) => typeof name !== 'undefined')

        out.value = albumNames.join(', ')
    })
</script>

<template>
    <VSkeletonLoader v-if="loading" />
    <div v-else>
        {{ out ?? value }}
    </div>
</template>
