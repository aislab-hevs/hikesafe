import L from 'leaflet'

/**
 * Calculate the length in meters of a Leaflet Polyline
 * @param polyline Leaflet Polyline
 * @returns {number} Length in meters
 */
function getPolylineLength(polyline: L.Polyline): number {
  const points: L.LatLng[] = polyline.getLatLngs() as L.LatLng[]
  if (!points || !points.length) return 0

  let [previousPoint] = points
  let totalDistance: number = 0

  for (let index: number = 1; index < points.length; index++) {
    const currentPoint: L.LatLng = points[index]!
    totalDistance += previousPoint!.distanceTo(currentPoint)
    previousPoint = currentPoint
  }

  return totalDistance
}

const LeafletUtils = {
  getPolylineLength,
}

export default LeafletUtils
