import * as L from 'leaflet'

const swissTopo = L.tileLayer(
  'https://wmts10.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg',
  {
    id: 'SwissTopo',
    attribution: '&copy; <a target="new" href="https://www.swisstopo.admin.ch/en">swisstopo</a>',
  },
)

const swissTopoNoColor = L.tileLayer(
  'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-grau/default/current/3857/{z}/{x}/{y}.jpeg',
  {
    id: 'SwissTopo',
    attribution: '&copy; <a target="new" href="https://www.swisstopo.admin.ch/en">swisstopo</a>',
  },
)

const openTopoMap = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
  id: 'OpenTopoMap',
  attribution: '&copy; <a target="new" href="https://opentopomap.org">OpenTopoMap</a>',
})

const openStreetMap = L.tileLayer('https://tile.osm.ch/switzerland/{z}/{x}/{y}.png', {
  id: 'OpenStreetMap',
  attribution:
    '&copy; <a target="new" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
})

const MapLayers = {
  swissTopo,
  swissTopoNoColor,
  openTopoMap,
  openStreetMap,
}

export default MapLayers
