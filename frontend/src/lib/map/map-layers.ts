import L from 'leaflet'

const SwissTopoId: string = 'SwissTopo'
const SwissTopoNoColorId: string = 'SwissTopoNoColor'
const OpenTopoMapId: string = 'OpenTopoMap'
const OpenStreetMapId: string = 'OpenStreetMap'

function getSwissTopo(): L.TileLayer {
  return L.tileLayer(
    'https://wmts10.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg',
    {
      id: SwissTopoId,
      attribution: '&copy; <a target="new" href="https://www.swisstopo.admin.ch/en">swisstopo</a>',
    },
  )
}

function getSwissTopoNoColor(): L.TileLayer {
  return L.tileLayer(
    'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-grau/default/current/3857/{z}/{x}/{y}.jpeg',
    {
      id: SwissTopoNoColorId,
      attribution: '&copy; <a target="new" href="https://www.swisstopo.admin.ch/en">swisstopo</a>',
    },
  )
}

function getOpenTopoMap(): L.TileLayer {
  return L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    id: OpenTopoMapId,
    attribution: '&copy; <a target="new" href="https://opentopomap.org">OpenTopoMap</a>',
  })
}

function getOpenStreetMap(): L.TileLayer {
  return L.tileLayer('https://tile.osm.ch/switzerland/{z}/{x}/{y}.png', {
    id: OpenStreetMapId,
    attribution:
      '&copy; <a target="new" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  })
}

const MapLayers = {
  SwissTopoId,
  SwissTopoNoColorId,
  OpenTopoMapId,
  OpenStreetMapId,
  getSwissTopo,
  getSwissTopoNoColor,
  getOpenTopoMap,
  getOpenStreetMap,
}

export default MapLayers
