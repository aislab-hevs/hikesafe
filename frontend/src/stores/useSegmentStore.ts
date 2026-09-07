import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import L, { type LeafletMouseEvent } from 'leaflet'
import type { Mission, Segment } from '@/types/api-types'
import LeafletUtils from '@/lib/leaflet-utils.ts'

const DEFAULT_COLOR: string = '#3388ff'
const SELECTED_COLOR: string = 'orange'
const HOVER_COLOR: string = 'green'

export const useSegmentStore = defineStore('segments', () => {
  const selectedSegments = ref<Segment[]>([])

  // The length of each segment is already calculated, they only need to be summed up
  const totalSegmentsLength = computed<string>(() => {
    const meters = selectedSegments.value.reduce(
      (total: number, segment: Segment) => total + segment.length!,
      0,
    )
    return (meters / 1000).toFixed(2)
  })

  function loadMissionSegments(mission: Mission): void {
    selectedSegments.value = [...mission.segments!]
  }

  function addSegments(group: L.LayerGroup, segments: Segment[]): void {
    segments.forEach((segment) => {
      if (findIndex(segment.id) !== -1) return
      const line = addLineToMapGroup(group, segment)
      addLineEvents(line, segment)
    })
  }

  function addSelectedSegmentsToMapGroup(group: L.LayerGroup): L.LatLng {
    if (selectedSegments.value.length === 0) throw Error('Empty selected segments')
    const lineBounds = L.latLngBounds(selectedSegments.value[0]!.coordinates)

    selectedSegments.value.forEach((segment: Segment) => {
      const line: L.Polyline = addLineToMapGroup(group, segment, SELECTED_COLOR)
      lineBounds.extend(line.getBounds())
      addLineEvents(line, segment)
      segment.length = LeafletUtils.getPolylineLength(line)
    })

    return lineBounds.getCenter()
  }

  function addLineToMapGroup(
    group: L.LayerGroup,
    segment: Segment,
    color: string = DEFAULT_COLOR,
  ): L.Polyline {
    // Map the coordinates to Leaflet latLng objects
    const points: L.LatLng[] = segment.coordinates.map(([lat, lng]) => L.latLng(lat, lng))
    const line: L.Polyline = L.polyline(points, { color, weight: 7, id: segment.id }).addTo(group)

    // Add circle to the start of the segment
    L.circleMarker(points[0]!, {
      radius: 5,
      color: 'black',
      fillColor: 'lightblue',
      fillOpacity: 1,
      weight: 2,
      interactive: false,
      id: segment.id,
    }).addTo(group)

    return line
  }

  function addLineEvents(line: L.Polyline, segment: Segment): void {
    // Change the color on hover
    line.on('mouseover', (event: LeafletMouseEvent) => {
      event.target.setStyle({ color: HOVER_COLOR })
    })

    // Change the color back when leaving the hover
    line.on('mouseout', (event: LeafletMouseEvent) => {
      let color: string = DEFAULT_COLOR
      if (findIndex(segment.id) !== -1) color = SELECTED_COLOR
      event.target.setStyle({ color })
    })

    // Add the segment to the list of selected segments when clicked on
    // or remove it if it is already in the list.
    line.on('click', (event: LeafletMouseEvent) => {
      const index: number = findIndex(segment.id)
      if (index !== -1) {
        event.target.setStyle({ color: DEFAULT_COLOR })
        selectedSegments.value.splice(index, 1)
      } else {
        event.target.setStyle({ color: SELECTED_COLOR })
        selectedSegments.value.push({ ...segment, length: LeafletUtils.getPolylineLength(line) })
      }
    })
  }

  function clearSegments(group: L.LayerGroup): void {
    group.eachLayer((layer) => {
      if (findIndex(layer.options.id as number) === -1) group.removeLayer(layer)
    })
  }

  function findIndex(id: number): number {
    return selectedSegments.value.findIndex((segment) => segment.id === id)
  }

  function $reset(): void {
    selectedSegments.value = []
  }

  return {
    selectedSegments,
    totalSegmentsLength,
    loadMissionSegments,
    addSegments,
    addSelectedSegmentsToMapGroup,
    clearSegments,
    $reset,
  }
})
