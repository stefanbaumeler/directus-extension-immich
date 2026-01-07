import { defineEndpoint } from '@directus/extensions-sdk'
import { getCache, setCache } from './cache'

export default defineEndpoint({
    id: 'immich',
    handler: (router, { env }) => {
        router.get('/*', async (req, res) => {
            const cached = getCache(req.url)

            if (cached) {
                return res.json(cached)
            }

            if (!req.accountability.user) {
                res.status(401).send({
                    error: 'Not authenticated'
                })

                return
            }

            try {
                const response = await fetch(`${env.IMMICH_API_URL}${req.url}`, {
                    method: 'GET',
                    headers: {
                        'x-api-key': env.IMMICH_API_KEY
                    }
                })

                if (!response.ok) {
                    throw new Error(`Immich returned ${response.status}`)
                }

                const contentType = response.headers.get('content-type') || ''

                if (contentType.includes('application/json')) {
                    const data = await response.json()
                    setCache(req.url, data, 10000)
                    res.setHeader('Content-Type', 'application/json')
                    res.send(data)

                    return
                }

                const arrayBuffer = await response.arrayBuffer()
                const buffer = Buffer.from(arrayBuffer)

                res.setHeader('Content-Type', contentType)
                res.send(buffer)
            } catch (err) {
                console.error('Immich proxy error:', err)
                res.status(500).send({
                    error: 'Immich request failed'
                })
            }
        })

        router.post('/search/metadata', async (req, res) => {
            if (!req.accountability.user) {
                res.status(401).send({
                    error: 'Not authenticated'
                })

                return
            }

            const response = await fetch(`${env.IMMICH_API_URL}${req.body.query ? req.url : '/search/metadata'}`, {
                method: 'POST',
                headers: {
                    'x-api-key': env.IMMICH_API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(req.body.query ? req.body : {
                    order: 'desc',
                    orderBy: 'createdAt'
                })
            })

            const contentType = response.headers.get('content-type') || ''

            if (contentType.includes('application/json')) {
                const data = await response.json()
                res.setHeader('Content-Type', 'application/json')
                res.send(data)

                return
            }

            const arrayBuffer = await response.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)

            res.setHeader('Content-Type', contentType)
            res.send(buffer)
        })
    }
})
