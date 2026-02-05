import L, { type ControlPosition, type LeafletMouseEvent } from 'leaflet'
import type { Coordinates, Pod } from '@/types/api-types'
import MapMarkers from '@/lib/map/map-markers.ts'

function drawLine(
  points: Coordinates[],
  map: L.Map,
  group: L.LayerGroup,
  options?: { flyTo?: boolean; center?: boolean; markers?: boolean },
): L.LatLng | null {
  if (points.length === 0) return null

  const coordinates: L.LatLng[] = points.map(({ lat, lng }) => L.latLng(lat, lng))
  const line: L.Polyline = L.polyline(coordinates, {
    color: 'red',
    weight: 8,
    interactive: false,
  }).addTo(group)

  if (options?.markers ?? false) {
    L.marker(points[0]!, { icon: MapMarkers.start }).addTo(group)
    L.marker(points[points.length - 1]!, { icon: MapMarkers.end }).addTo(group)
  }

  const center: L.LatLng = line.getBounds().getCenter()
  if (options?.flyTo ?? false) map.flyTo(center, 14)
  else if (options?.center ?? false) map.setView(center, 14)

  return center
}

function drawPods(
  pods: Pod[],
  group: L.LayerGroup,
  onClick: ((pod: Pod, event: LeafletMouseEvent) => void) | null = null,
): { marker: L.Marker; pod: Pod }[] {
  return pods.map((pod) => {
    const point: L.LatLng = L.latLng(pod.location.lat, pod.location.lng)
    const level: number = pod?.technicalLevel
    const marker: L.Marker = L.marker(point, { icon: MapMarkers.pod(level - 1) }).addTo(group)
    if (onClick) marker.on('click', (event: LeafletMouseEvent) => onClick(pod, event))
    return { marker, pod }
  })
}

function createPopup({
  minWidth = 320,
  maxWidth = 400,
  autoPan = true,
}: {
  minWidth?: number
  maxWidth?: number
  autoPan?: boolean
}): { popup: L.Popup; container: HTMLDivElement } {
  const container: HTMLDivElement = L.DomUtil.create('div')
  const popup: L.Popup = L.popup({
    minWidth: minWidth ?? 320,
    maxWidth: maxWidth ?? 400,
    autoPan: autoPan ?? true,
  }).setContent(container)
  return { popup, container }
}

function createControl(position: ControlPosition = 'bottomleft'): {
  control: L.Control
  container: HTMLDivElement
} {
  const container: HTMLDivElement = L.DomUtil.create('div', 'leaflet-bar')

  const Control = L.Control.extend({
    onAdd: () => {
      L.DomEvent.disableClickPropagation(container)
      L.DomEvent.disableScrollPropagation(container)

      return container
    },
  })

  return { control: new Control({ position }), container }
}

const MapUtils = {
  drawLine,
  drawPods,
  createPopup,
  createControl,
}

export default MapUtils
