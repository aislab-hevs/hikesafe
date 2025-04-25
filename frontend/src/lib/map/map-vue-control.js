import L from 'leaflet'
import { buildApp } from '@/main.js'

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
