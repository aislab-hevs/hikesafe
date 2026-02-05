import L from 'leaflet'
import 'leaflet.awesome-markers'
import { dangerColorsWords } from '@/lib/danger-colors.ts'

const start: L.Icon = L.AwesomeMarkers.icon({
  icon: 'flag',
  prefix: 'fa',
  markerColor: 'green',
})

const end: L.Icon = L.AwesomeMarkers.icon({
  icon: 'flag',
  prefix: 'fa',
  markerColor: 'red',
})

function pod(color: number = 0): L.Icon {
  return L.AwesomeMarkers.icon({
    icon: 'exclamation-triangle',
    prefix: 'fa',
    markerColor: dangerColorsWords[color],
  })
}

function route(color: number = 0): L.Icon {
  return L.icon({
    iconUrl: `markers/icon-hiker-${dangerColorsWords[color]}.png`,
    iconAnchor: [15, 36],
    popupAnchor: [1, -20],
  })
}

const MapMarkers = { start, end, pod, route }

export default MapMarkers
