import axios, { type AxiosInstance } from 'axios'
import type { Coordinates, Route } from '@/types/api-types'
import proj4 from 'proj4'

export interface ElevationProfile {
  elevation: number
  distance: number
  location: Coordinates
}

interface GeoAdminProfile {
  alts: { COMB: number; DTM2: number; DTM25: number }
  dist: number
  easting: number
  northing: number
}

const GeoAdminInstance: AxiosInstance = axios.create({
  baseURL: 'https://api3.geo.admin.ch/rest/services',
})

/**
 * Get an elevation profile for a specified route.
 * The data is coming from geo.admin.ch
 * @param route Route object
 */
async function getElevationProfile(route: Route): Promise<ElevationProfile[]> {
  const swissCoordinates = route.points.map((point) =>
    proj4('EPSG:4326', 'EPSG:2056', [point.lng, point.lat]),
  )

  const bodyData = new URLSearchParams()
  bodyData.append('sr', '2056')
  bodyData.append('geom', JSON.stringify({ type: 'LineString', coordinates: swissCoordinates }))

  const response = await GeoAdminInstance.post('/profile.json', bodyData.toString())
  return response.data.map((data: GeoAdminProfile) => {
    const transformed: [number, number] = proj4('EPSG:2056', 'EPSG:4326', [
      data.easting,
      data.northing,
    ])

    return {
      elevation: data.alts.DTM2,
      distance: data.dist,
      location: { lat: transformed[1], lng: transformed[0] },
    }
  })
}

const GeoAdminService = { getElevationProfile }

export default GeoAdminService
