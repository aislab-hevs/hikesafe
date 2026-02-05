import type { LeafletEvent } from 'leaflet'
import { JsonProvider } from 'leaflet-geosearch'

interface GeoAdminResultAttributes {
  detail: string
  geom_quadindex: string
  geom_st_box2d: string
  label: string
  lat: number
  lon: number
  num: number
  objectclass: string
  origin: string
  rank: number
  x: number
  y: number
  zoomlevel: number
}

interface GeoAdminResult {
  id: number
  weight: number
  attrs: GeoAdminResultAttributes
}

interface GeoAdminData {
  fuzzy: string
  results: GeoAdminResult[]
}

interface ShowLocationEventLocation {
  bounds: any
  label: string
  x: number
  y: number
}

export interface ShowLocationEvent extends LeafletEvent {
  location: ShowLocationEventLocation
}

export class GeoAdminProvider extends JsonProvider<GeoAdminData, string> {
  endpoint({ query }: { query: string }): string {
    // Result: https://example.com/api/search?q=some%20address&f=json
    return this.getUrl('https://api3.geo.admin.ch/rest/services/api/SearchServer', {
      searchText: query,
      type: 'locations',
    })
  }

  parse({ data }: { data: any }) {
    // Note that `data` is the raw result returned by the server. This
    // method should return data in the SearchResult format.
    return data.results.map((result: GeoAdminResult) => ({
      x: result.attrs.lon,
      y: result.attrs.lat,
      label: result.attrs.label.replace(/<[^>]*>/g, ''),
      bounds: null,
    }))
  }
}
