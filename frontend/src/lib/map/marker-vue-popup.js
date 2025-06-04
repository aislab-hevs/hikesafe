import L from 'leaflet'
import { buildApp } from '@/main.js'

/**
 * Function builds a Leaflet popup using a new Vue instance.
 * > Keep in mind, that the popup needs to be removed before the map gets unmounted.
 * > Otherwise, the Vue instance will **never** be unmounted.
 * @param marker Leaflet marker to which the popup will be bound
 * @param rootComponent Component mounted to the Vue instance.
 * @param props Component props
 * @param options Leaflet popup options
 * @returns {{popup: *, ref: {value: *}}} Leaflet popup and template ref
 */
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
  const ref = { value: null }
  let isMounted = false

  const mount = () => {
    if (isMounted) return
    ref.value = app.mount(content)
    isMounted = true
  }

  const unmount = () => {
    if (isMounted) app.unmount()
  }

  popup.on('popupopen', mount)
  popup.on('remove', unmount)

  return { popup, ref }
}
