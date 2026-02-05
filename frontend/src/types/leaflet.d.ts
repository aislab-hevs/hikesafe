import * as L from 'leaflet'

declare module 'leaflet' {
  interface PolylineOptions {
    id?: number | string
  }

  interface CircleMarkerOptions {
    id?: number | string
  }

  interface LayerOptions {
    id?: number | string
  }

  namespace AwesomeMarkers {
    function icon(options: {
      icon?: string
      prefix?: string
      markerColor?: string
      iconColor?: string
    }): L.Icon
  }

  export const AwesomeMarkers: typeof AwesomeMarkers
}
