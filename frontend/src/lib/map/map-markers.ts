import L from 'leaflet'
import 'leaflet.awesome-markers'
import DangerColors from '@/lib/danger-colors.ts'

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

function pod(level: number = 1): L.Icon {
  return L.AwesomeMarkers.icon({
    icon: 'exclamation-triangle',
    prefix: 'fa',
    markerColor: DangerColors.getLevelColorWord(level),
  })
}

function route(level: number = 1): L.Icon {
  return L.icon({
    iconUrl: `markers/icon-hiker-${DangerColors.getLevelColorWord(level)}.png`,
    iconAnchor: [15, 36],
    popupAnchor: [1, -20],
  })
}

const MapMarkers = { start, end, pod, route }

export default MapMarkers
