/**
 * Function parses a GPX string to a list of coordinate objects with the elevation, if available
 * @param gpxString A GPX string
 * @returns {*[]} List of coordinates from the GPX string in the following format: `[{lat: 1, lng: 1, ele?: 1},...]`
 */
export default function parseGpx(gpxString) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(gpxString, 'application/xml')

  const route = doc.getElementsByTagName('rte')

  if (route.length === 0) {
    const track = doc.getElementsByTagName('trk')
    if (track.length === 0) {
      throw new Error('The GPX file does not contain any route information.')
    }
    return parseTrack(track[0])
  } else {
    return parseRoute(route[0])
  }
}

/**
 * Parses a GPX "rte" or "trkseg" node
 * @param route "rte" or "trkseg" node
 * @returns {*[]}
 */
function parseRoute(route) {
  const result = []

  for (let i = 0; i < route.children.length; i++) {
    const { attributes, children } = route.children[i]
    const childValues = {}

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const { localName, innerHTML } = children[childIndex]
      if (localName === 'ele') {
        childValues[localName] = parseFloat(innerHTML)
      }
    }

    result.push({
      lat: parseFloat(attributes.lat.value),
      lng: parseFloat(attributes.lon.value),
      ...childValues,
    })
  }

  return result
}

/**
 * Parses a GPX "trk" node
 * @param track "trk" node
 * @returns {*[]}
 */
function parseTrack(track) {
  const trackSegments = track.getElementsByTagName('trkseg')
  const results = []

  for (let i = 0; i < trackSegments.length; i++) {
    results.push(...parseRoute(trackSegments[i]))
  }

  return results
}
