import 'leaflet.awesome-markers'
import L from 'leaflet'
import { dangerColorsWords } from '@/lib/danger-colors.js'

const start = L.AwesomeMarkers.icon({
  icon: 'flag',
  prefix: 'fa',
  markerColor: 'green',
})

const end = L.AwesomeMarkers.icon({
  icon: 'flag',
  prefix: 'fa',
  markerColor: 'red',
})

const pod = (color = 0) =>
  L.AwesomeMarkers.icon({
    icon: 'exclamation-triangle',
    prefix: 'fa',
    markerColor: dangerColorsWords[color],
  })

const route = (color = 0) => {
  return L.icon({
    iconUrl: `markers/icon-hiker-${dangerColorsWords[color]}.png`,
    iconAnchor: [15, 36],
    popupAnchor: [1, -20],
  })
}

const MapMarkers = {
  start,
  end,
  pod,
  route,
}

export default MapMarkers
