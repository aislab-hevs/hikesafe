import axios, { type AxiosInstance, type AxiosResponse } from 'axios'
import type { Segment } from '@/types/api-types'

interface SwissTopoResponseResult {
  id: number
  featureId: number
  layerBodId: string

  type: string
  layerName: string
  bbox: [number, number, number, number]

  geometry: {
    coordinates: [number, number][]
    type: string
  }

  properties: {
    bridgetype?: any
    hikingtype?: any
    label: number
    tunneltype: any
  }
}

interface SwissTopoResponse {
  results: SwissTopoResponseResult[]
}

const SwissTopoInstance: AxiosInstance = axios.create({
  baseURL: 'https://api3.geo.admin.ch/rest/services/all/MapServer',
})

const baseParams: { [key: string]: string } = {
  geometryType: 'esriGeometryPoint',
  layers: 'all:ch.swisstopo.swisstlm3d-wanderwege',
  mapExtent: '8.225000043, 46.815000098, 8.226323416, 46.815890570',
  imageDisplay: '100,100,100',
  tolerance: '5000',
  returnGeometry: 'true',
  geometryFormat: 'geojson',
  sr: '4326',
}

async function fetchSegments(
  lat: number,
  lng: number,
  offset?: number,
  signal?: AbortSignal,
): Promise<Segment[]> {
  const params = {
    geometry: [lng, lat].toString(),
    ...baseParams,
    ...(offset && { offset: offset.toString() }),
  }

  const response: AxiosResponse<SwissTopoResponse> = await SwissTopoInstance.get('/identify', {
    params: new URLSearchParams(params),
    signal,
  })

  return parseSegments(response.data.results)
}

async function fetchSegmentsRecursive(
  lat: number,
  lng: number,
  results: Segment[] = [],
  offset?: number,
  signal?: AbortSignal,
) {
  const segments: Segment[] = await fetchSegments(lat, lng, offset, signal)
  results = [...results, ...segments]
  if (segments.length > 200) {
    const currentOffset = offset ? offset + 201 : 201
    return fetchSegmentsRecursive(lat, lng, results, currentOffset, signal)
  }

  return results
}

async function fetchAllSegments(
  lat: number,
  lng: number,
  signal?: AbortSignal,
): Promise<Segment[]> {
  return await fetchSegmentsRecursive(lat, lng, [], undefined, signal)
}

function parseSegments(results: SwissTopoResponseResult[]): Segment[] {
  return results.map((result) => ({
    id: result.id,
    coordinates: result.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
  }))
}

const SwissTopoService = {
  fetchSegments,
  fetchAllSegments,
}

export default SwissTopoService
