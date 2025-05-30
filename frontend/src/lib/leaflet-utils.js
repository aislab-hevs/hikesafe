/**
 * Calculate the length in meters of a Leaflet Polyline
 * @param polyline Leaflet Polyline
 * @returns {number} Length in meters
 */
const getPolylineLength = (polyline) => {
  const points = polyline.getLatLngs()
  if (!points || !points.length) return 0

  let [previousPoint] = points
  let totalDistance = 0

  for (let index = 1; index < points.length; index++) {
    const currentPoint = points[index]
    totalDistance += previousPoint.distanceTo(currentPoint)
    previousPoint = currentPoint
  }

  return totalDistance
}

const LeafletUtils = {
  getPolylineLength,
}

export default LeafletUtils
