const colorsWords: string[] = ['green', 'blue', 'purple', 'orange', 'red']
const colors: ['#72B026', '#37A8DA', '#D152B8', '#F59630', '#D13D29'] = [
  '#72B026',
  '#37A8DA',
  '#D152B8',
  '#F59630',
  '#D13D29',
]

/**
 * Get the danger hex color associated with the provided level.
 * There are only 5 danger colors, so the level will be clamped between 1 and 5.
 * @param level Pod or Route level
 */
function getLevelColor(level: number): string {
  return colors[getClampedLevel(level) - 1]!
}

/**
 * Get the danger word color associated with the provided level.
 * These word colors should be used in combination with AwesomeMarkers.
 * There are only 5 danger colors, so the level will be clamped between 1 and 5.
 * @param level Pod or Route level
 */
function getLevelColorWord(level: number): string {
  return colorsWords[getClampedLevel(level) - 1]!
}

/**
 * Get the danger text color CSS class associated with the provided level.
 * There are only 5 danger colors, so the level will be clamped between 1 and 5.
 * @param level Pod or Route level
 */
function getTextClass(level: number): string {
  return `text-danger-${getClampedLevel(level)}`
}

/**
 * Get the danger background color CSS class associated with the provided level.
 * There are only 5 danger colors, so the level will be clamped between 1 and 5.
 * @param level Pod or Route level
 */
function getBackgroundClass(level: number): string {
  return `bg-danger-${getClampedLevel(level)}`
}

function getClampedLevel(level: number): number {
  return Math.min(Math.max(level, 1), 5)
}

const DangerColors = {
  getLevelColor,
  getLevelColorWord,
  getTextClass,
  getBackgroundClass,
}

export default DangerColors
