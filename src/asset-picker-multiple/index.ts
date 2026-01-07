import { defineInterface } from '@directus/extensions-sdk'
import InterfaceComponent from './interface.vue'

export default defineInterface({
    id: 'immich-asset-picker-multiple',
    name: 'Immich Asset Picker (Multiple)',
    icon: 'image',
    description: 'Pick assets directly from Immich.',
    component: InterfaceComponent,
    options: null,
    types: ['json']
})
