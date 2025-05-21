import axios from 'axios'

const SwissTopoInstance = axios.create({
  baseURL: 'https://api3.geo.admin.ch/rest/services/all/MapServer',
})

const baseParams = {
  geometryType: 'esriGeometryPoint',
  layers: 'all:ch.swisstopo.swisstlm3d-wanderwege',
  mapExtent: '8.225000043, 46.815000098, 8.226323416, 46.815890570',
  imageDisplay: '100,100,100',
  tolerance: 5000,
  returnGeometry: true,
  geometryFormat: 'geojson',
  sr: 4326,
}

const fetchSegments = async (lat, lng, results, offset, signal = undefined) => {
  const params = {
    geometry: [lng, lat],
    ...baseParams,
    ...(offset && { offset }),
  }

  const response = await SwissTopoInstance.get('/identify', {
    params: new URLSearchParams(params),
    signal,
  })
  return parseSegments(response.data.results)
}

const fetchSegmentsRecursive = async (lat, lng, results = [], offset, signal = undefined) => {
  const segments = await fetchSegments(lat, lng, results, offset)
  results = [...results, ...segments]
  if (segments.length > 200) {
    const currentOffset = offset ? offset + 201 : 201
    return fetchSegmentsRecursive(lat, lng, results, currentOffset, signal)
  }

  return results
}

const fetchAllSegments = async (lat, lng, signal) => {
  return await fetchSegmentsRecursive(lat, lng, [], undefined, signal)
}

const parseSegments = (results) => {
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
