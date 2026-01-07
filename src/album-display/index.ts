import { defineDisplay } from '@directus/extensions-sdk'
import DisplayComponent from './display.vue'

export default defineDisplay({
    id: 'immich-album-display',
    name: 'Immich Album Display',
    icon: 'photo_album',
    description: 'Display an album from Immich',
    component: DisplayComponent,
    options: null,
    types: ['string', 'json']
})
