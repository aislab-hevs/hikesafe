import L from 'leaflet'
import MapMarkers from '@/lib/map/map-markers.js'

export function drawLine(points, map, group, flyTo = false) {
  const coordinates = points.map(({ lat, lng }) => L.latLng(lat, lng))
  const line = L.polyline(coordinates, { color: 'red', weight: 8 }).addTo(group)

  L.marker(points[0], { icon: MapMarkers.start }).addTo(group)
  L.marker(points[points.length - 1], { icon: MapMarkers.end }).addTo(group)

  const center = line.getBounds().getCenter()
  if (flyTo) map.flyTo(center, 14)
  else map.setView(center, 14)
}

export function drawPods(pods, group, onClick = null) {
  return pods.map((pod) => {
    const point = L.latLng(pod.location.lat, pod.location.lng)
    const level = pod?.technicalLevel
    const marker = L.marker(point, { icon: MapMarkers.pod(level - 1) }).addTo(group)
    if (onClick) marker.on('click', (event) => onClick(pod, event))
    return { marker, pod }
  })
}
