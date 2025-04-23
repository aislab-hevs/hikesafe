import 'leaflet.awesome-markers'
import L from 'leaflet'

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

const MapMarkers = {
  start,
  end,
}

export default MapMarkers
