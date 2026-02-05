export interface GpxOutput {
  lat: number
  lng: number
  ele?: number
}

/**
 * Function parses a GPX string to a list of coordinate objects with the elevation, if available
 * @param gpxString A GPX string
 * @returns {{lat: number, lng: number, ele?: number}[]} List of coordinates from the GPX string
 */
export default function parseGpx(gpxString: string): GpxOutput[] {
  const parser = new DOMParser()
  const doc: Document = parser.parseFromString(gpxString, 'application/xml')

  const route: HTMLCollectionOf<Element> = doc.getElementsByTagName('rte')

  if (route.length === 0) {
    const track: HTMLCollectionOf<Element> = doc.getElementsByTagName('trk')
    if (track.length === 0) {
      throw new Error('The GPX file does not contain any route information.')
    }
    return parseTrack(track[0]!)
  } else {
    return parseRoute(route[0]!)
  }
}

/**
 * Parses a GPX "rte" or "trkseg" node
 * @param route "rte" or "trkseg" node
 * @returns {{lat: number, lng: number, ele?: number}[]}
 */
function parseRoute(route: Element): GpxOutput[] {
  const result = []

  for (let i = 0; i < route.children.length; i++) {
    const { attributes, children } = route.children[i]!
    const childValues: { [key: string]: number } = {}

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const { localName, innerHTML } = children[childIndex]!
      if (localName === 'ele') {
        childValues[localName] = parseFloat(innerHTML)
      }
    }

    result.push({
      lat: parseFloat(attributes.getNamedItem('lat')!.value),
      lng: parseFloat(attributes.getNamedItem('lon')!.value),
      ...childValues,
    })
  }

  return result
}

/**
 * Parses a GPX "trk" node
 * @param track "trk" node
 * @returns {{lat: number, lng: number, ele?: number}[]}
 */
function parseTrack(track: Element): GpxOutput[] {
  const trackSegments: HTMLCollectionOf<Element> = track.getElementsByTagName('trkseg')
  const results: GpxOutput[] = []

  for (let i = 0; i < trackSegments.length; i++) {
    results.push(...parseRoute(trackSegments[i]!))
  }

  return results
}
