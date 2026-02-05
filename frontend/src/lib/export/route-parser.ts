import type { Route } from '@/types/api-types'

/**
 * Parse a route to the GPX format.
 * Uses the rte tag for the coordinates.
 * @param route Route object
 */
function toGpx(route: Route): void {
  const latRange: [number, number] = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER]
  const lngRange: [number, number] = [Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER]
  const segments: string[] = []

  route.points.forEach((point) => {
    const { lat, lng } = point

    latRange[0] = Math.min(lat, latRange[0])
    latRange[1] = Math.max(lat, latRange[1])

    lngRange[0] = Math.min(lng, lngRange[0])
    lngRange[1] = Math.max(lng, lngRange[1])

    segments.push(`        <rtept lat="${lat}" lon="${lng}"/>\n`)
  })

  const result: string =
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<gpx version="1.1" creator="HikeSafe"\n' +
    '     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.topografix.com/GPX/1/1"\n' +
    '     xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">\n' +
    '    <metadata>\n' +
    `        <name>${route.name}</name>\n` +
    `        <bounds minlat="${latRange[0]}" minlon="${lngRange[0]}" maxlat="${latRange[1]}"\n` +
    `                maxlon="${lngRange[1]}"/>\n` +
    '    </metadata>\n' +
    '    <rte>\n' +
    segments.join('') +
    '    </rte>\n' +
    '</gpx>'

  // Download a GPX file
  const link: HTMLAnchorElement = document.createElement('a')
  link.download = `${route.name}.gpx`
  link.href = 'data:application/gpx+xml;charset=utf-8,' + encodeURIComponent(result)
  link.click()
}

/**
 * Parse a route to the KML format
 * @param route
 */
function toKml(route: Route): void {
  const segments: string[] = route.points.map((point) => {
    const { lat, lng } = point
    return `${lng},${lat}`
  })

  const result: string =
    '<kml xmlns="http://www.opengis.net/kml/2.2"\n' +
    '     xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n' +
    '     xsi:schemaLocation="http://www.opengis.net/kml/2.2 https://developers.google.com/kml/schema/kml22gx.xsd">\n' +
    '    <Document id="${route.id}">\n' +
    `        <name>${route.name}</name>\n` +
    '        <Placemark>\n' +
    `            <description>${route.description}</description>\n` +
    '            <Style>\n' +
    '                <LineStyle>\n' +
    '                    <color>ff0000ff</color>\n' +
    '                </LineStyle>\n' +
    '                <PolyStyle>\n' +
    '                    <fill>0</fill>\n' +
    '                </PolyStyle>\n' +
    '            </Style>\n' +
    '            <LineString>\n' +
    '                <coordinates>' +
    segments.join(' ') +
    '</coordinates>\n' +
    '            </LineString>\n' +
    '        </Placemark>\n' +
    '    </Document>\n' +
    '</kml>'

  // Download a KML file
  const link: HTMLAnchorElement = document.createElement('a')
  link.download = `${route.name}.kml`
  link.href = 'data:application/xml;charset=utf-8,' + encodeURIComponent(result)
  link.click()
}

const RouteParser = {
  toGpx,
  toKml,
}

export default RouteParser
