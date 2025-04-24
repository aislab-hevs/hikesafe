import 'leaflet.awesome-markers'
import L from 'leaflet'

const dangerColors = ['green', 'blue', 'purple', 'orange', 'red']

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
    markerColor: dangerColors[color],
  })

const MapMarkers = {
  start,
  end,
  pod,
}

export default MapMarkers
