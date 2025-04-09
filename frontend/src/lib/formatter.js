// checks if an object is a Date
const isDate = (obj) => Object.prototype.toString.call(obj) === '[object Date]'

// checks if an object is a Regular Expression
const isRegex = (obj) => Object.prototype.toString.call(obj) === '[object RegExp]'

/**
 * Snakeize - converts objects with camelCase properties
 * to have snake_case properties
 * @author Ben Pocklington
 * @param {Object} obj camelCase object
 * @returns {Object} snake_case object
 */
const snakeize = (obj) => {
  // treat specific types
  if (!obj || typeof obj !== 'object') return obj
  if (isDate(obj) || isRegex(obj)) return obj
  if (Array.isArray(obj)) return obj.map(snakeize)

  // convert
  return Object.keys(obj).reduce((acc, key) => {
    const camel =
      key[0].toLowerCase() + key.slice(1).replace(/([A-Z]+)/g, (_, x) => `_${x.toLowerCase()}`)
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
const camelize = (obj) => {
  // treat specific types
  if (!obj || typeof obj !== 'object') return obj
  if (isDate(obj) || isRegex(obj)) return obj
  if (Array.isArray(obj)) return obj.map(camelize)

  // convert
  return Object.keys(obj).reduce((acc, key) => {
    const snake =
      key[0].toLowerCase() + key.slice(1).replace(/[_.-](\w|$)/g, (_, x) => x.toUpperCase())
    acc[snake] = camelize(obj[key])
    return acc
  }, {})
}

const Formatter = {
  camelize,
  snakeize,
}

export default Formatter
