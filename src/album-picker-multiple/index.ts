import { defineInterface } from '@directus/extensions-sdk'
import InterfaceComponent from './interface.vue'

export default defineInterface({
    id: 'immich-album-picker-multiple',
    name: 'Immich Album Picker (Multiple)',
    icon: 'photo_album',
    description: 'Pick albums directly from Immich.',
    component: InterfaceComponent,
    options: null,
    types: ['json']
})
