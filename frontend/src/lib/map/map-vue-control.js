import L from 'leaflet'
import { buildApp } from '@/main.js'

/**
 * Function builds a Leaflet control using a new Vue instance.
 * @param rootComponent Component mounted to the Vue instance.
 * @param position Position on the map
 * @returns {*} Leaflet control
 */
export default function buildControl(rootComponent, position = 'bottomleft') {
  const app = buildApp(rootComponent)

  const Control = L.Control.extend({
    onAdd: () => {
      const container = L.DomUtil.create('div', 'leaflet-bar')
      app.mount(container)

      L.DomEvent.disableClickPropagation(container)
      L.DomEvent.disableScrollPropagation(container)

      return container
    },
    onRemove: () => app.unmount(),
  })

  return new Control({ position })
}
