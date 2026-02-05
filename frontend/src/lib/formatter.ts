// checks if an object is a Date
import type { StringObject } from '@/types/general'

function isDate(obj: StringObject): boolean {
  return Object.prototype.toString.call(obj) === '[object Date]'
}

// checks if an object is a Regular Expression
function isRegex(obj: StringObject): boolean {
  return Object.prototype.toString.call(obj) === '[object RegExp]'
}

/**
 * Snakeize - converts objects with camelCase properties
 * to have snake_case properties
 * @author Ben Pocklington
 * @param {Object} obj camelCase object
 * @returns {Object} snake_case object
 */
function snakeize(obj: StringObject): StringObject {
  // treat specific types
  if (!obj || typeof obj !== 'object') return obj
  if (isDate(obj) || isRegex(obj)) return obj
  if (Array.isArray(obj)) return obj.map(snakeize)

  // convert
  return Object.keys(obj).reduce((acc: StringObject, key: string) => {
    const camel: string =
      key[0]?.toLowerCase() + key.slice(1).replace(/([A-Z]+)/g, (_, x) => `_${x.toLowerCase()}`)
    acc[camel] = snakeize(obj[key])
    return acc
  }, {})
}

/**
 * Camelize - converts objects with snake_case properties
 * to have camelCase properties
 * @author Ben Pocklington
 * @param {Object} obj snake_case object
 * @returns {Object} camelCase object
 */
function camelize(obj: StringObject): StringObject {
  // treat specific types
  if (!obj || typeof obj !== 'object') return obj
  if (isDate(obj) || isRegex(obj)) return obj
  if (Array.isArray(obj)) return obj.map(camelize)

  // convert
  return Object.keys(obj).reduce((acc: StringObject, key: string) => {
    const snake =
      key[0]?.toLowerCase() + key.slice(1).replace(/[_.-](\w|$)/g, (_, x) => x.toUpperCase())
    acc[snake] = camelize(obj[key])
    return acc
  }, {})
}

/**
 * Change the case of a string to camelCase
 * @param string {string} Input string
 * @returns {string} camelCase string
 */
function camelizeString(string: string): string {
  return string.toLowerCase().replace(/[-_\s]+(.)?/g, (_, char) => (char ? char.toUpperCase() : ''))
}

/**
 * Change the case of a string to snake_case
 * @param string {string} Input string
 * @returns {string} snake_case string
 */
function snakeCaseString(string: string): string {
  return string
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .toLowerCase()
}

const Formatter = {
  camelize,
  snakeize,
  camelizeString,
  snakeCaseString,
}

export default Formatter
