import { defineStore } from 'pinia'
import { reactive } from 'vue'
import L from 'leaflet'
import LeafletUtils from '@/lib/leaflet-utils.js'

const DEFAULT = '#3388ff'
const SELECTED = 'orange'
const HOVER = 'green'

const selectedSegments = reactive([])
const findIndex = (id) => selectedSegments.findIndex((segment) => segment.id === id)

export const useSegmentStore = defineStore('segments', () => {
  function addSegments(group, segments) {
    segments.forEach((segment) => {
      if (findIndex(segment.id) !== -1) return
      const line = addLine(group, segment)
      addLineEvents(line, segment)
    })
  }

  function addSelectedSegments(group) {
    const lineBounds = L.latLngBounds()

    selectedSegments.forEach((segment) => {
      const line = addLine(group, segment, SELECTED)
      lineBounds.extend(line.getBounds())
      addLineEvents(line, segment)
      segment.length = LeafletUtils.getPolylineLength(line)
    })

    return lineBounds.getCenter()
  }

  function addLine(group, segment, color = DEFAULT) {
    // Map the coordinates to Leaflet latLng objects
    const points = segment.coordinates.map(([lat, lng]) => L.latLng(lat, lng))
    const line = L.polyline(points, {
      color,
      weight: 7,
      id: segment.id,
    }).addTo(group)

    // Add circle to the start of the segment
    L.circle(points[0], {
      radius: 20,
      color: 'black',
      fillColor: 'lightblue',
      fillOpacity: 1,
      weight: 2,
      id: segment.id,
    }).addTo(group)
    return line
  }

  function addLineEvents(line, segment) {
    // Change the color on hover
    line.on('mouseover', (event) => {
      event.target.setStyle({ color: HOVER })
    })

    // Change the color back when leaving the hover
    line.on('mouseout', (event) => {
      let color = DEFAULT
      if (findIndex(segment.id) !== -1) color = SELECTED
      event.target.setStyle({ color })
    })

    // Add the segment to the list of selected segments when clicked on
    // or remove it if it is already in the list.
    line.on('click', (event) => {
      const index = findIndex(segment.id)
      if (index !== -1) {
        event.target.setStyle({ color: DEFAULT })
        selectedSegments.splice(index, 1)
      } else {
        event.target.setStyle({ color: SELECTED })
        selectedSegments.push({ ...segment, length: LeafletUtils.getPolylineLength(line) })
      }
    })
  }

  function clearSelectedSegments() {
    selectedSegments.length = 0
  }

  function loadSelectedSegments(mission) {
    selectedSegments.push(...mission.segments)
  }

  function clearSegments(group) {
    group.eachLayer((layer) => {
      if (findIndex(layer.options.id) === -1) group.removeLayer(layer)
    })
  }

  function addLoadingCircle(group, center) {
    L.circle(center, { radius: 5000 }).addTo(group)
  }

  function clearLoadingCircle(group) {
    group.clearLayers()
  }

  return {
    selectedSegments,
    clearSelectedSegments,
    loadSelectedSegments,
    addSegments,
    addSelectedSegments,
    clearSegments,

    addLoadingCircle,
    clearLoadingCircle,
  }
})
