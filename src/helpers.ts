import { TImmichAlbum, TImmichAsset } from './types'

export const fuzzy = (needle: string, haystack: string) => {
    if (needle.length > haystack.length) {
        return false
    }

    if (needle.length === haystack.length) {
        return needle === haystack
    }

    outer: for (let i = 0, j = 0; i < needle.length; i++) {
        let nch = needle.charCodeAt(i)

        while (j < haystack.length) {
            if (haystack.charCodeAt(j++) === nch) {
                continue outer
            }
        }

        return false
    }

    return true
}

export const fetchAlbums = async () => {
    try {
        const res = await fetch('/immich/albums')
        const data = await res.json() as TImmichAlbum[]

        return Array.isArray(data) ? data : [] as TImmichAlbum[]
    } catch (err) {
        console.error('Failed to load Immich albums:', err)
    }

    return [] as TImmichAlbum[]
}

export const fetchAsset = async (id: string) => {
    try {
        const res = await fetch(`/immich/assets/${id}`)

        return await res.json() as TImmichAsset
    } catch (err) {
        console.error('Failed to load Immich asset:', err)

        return undefined
    }
}

export const fetchAssets = async (query = '') => {
    try {
        const res = await fetch('/immich/search/metadata', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query
            })
        })

        const data = await res.json() as { assets?: { items?: TImmichAsset[] } } | undefined

        return Array.isArray(data?.assets?.items) ? data.assets.items : [] as TImmichAsset[]
    } catch (err) {
        console.error('Failed to load Immich albums:', err)
    }

    return [] as TImmichAsset[]
}
