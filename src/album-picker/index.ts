import { defineInterface } from '@directus/extensions-sdk'
import InterfaceComponent from './interface.vue'

export default defineInterface({
    id: 'immich-album-picker',
    name: 'Immich Album Picker',
    icon: 'photo_album',
    description: 'Pick an album directly from Immich.',
    component: InterfaceComponent,
    options: null,
    types: ['string']
})
