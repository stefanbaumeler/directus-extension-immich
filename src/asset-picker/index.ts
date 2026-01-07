import { defineInterface } from '@directus/extensions-sdk'
import InterfaceComponent from './interface.vue'

export default defineInterface({
    id: 'immich-asset-picker',
    name: 'Immich Asset Picker',
    icon: 'image',
    description: 'Pick an asset directly from Immich.',
    component: InterfaceComponent,
    options: null,
    types: ['string']
})
