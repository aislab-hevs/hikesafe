import L from 'leaflet'
import { buildApp } from '@/main.js'

export default function addMarkerPopup(
  marker,
  rootComponent,
  props = {},
  options = { maxWidth: 400, minWidth: 320 },
) {
  // Add popup
  const content = L.DomUtil.create('div')
  const popup = marker.bindPopup(content, options)

  const app = buildApp(rootComponent, false, { ...props, popup })
  let isMounted = false

  const mount = () => {
    if (isMounted) return
    app.mount(content)
    isMounted = true
  }

  const unmount = () => {
    if (isMounted) app.unmount()
  }

  popup.on('popupopen', mount)
  popup.on('remove', unmount)

  return popup
}
