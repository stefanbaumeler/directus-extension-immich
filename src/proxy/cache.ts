const cache = new Map()

export const setCache = (key: string, data: unknown, ttlMs: number) => {
    cache.set(key, {
        data,
        expires: Date.now() + ttlMs
    })
}

export const getCache = (key: string) => {
    const entry = cache.get(key)

    if (!entry) {
        return null
    }

    if (Date.now() > entry.expires) {
        cache.delete(key)

        return null
    }

    return entry.data
}
