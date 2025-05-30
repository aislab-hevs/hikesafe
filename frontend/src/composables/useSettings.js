import KeycloakService from '@/service/KeycloakService.js'

export const Settings = {
  RouteEvaluation: {
    key: 'routeEvaluation',
    default: 'technicalLevel',
  },
}

function readLocalStorage(key, defaultValue) {
  const userInfo = KeycloakService.getUserInfo()
  try {
    const userData = JSON.parse(localStorage.getItem(userInfo.id))
    if (userData !== null && userData[key] !== undefined) return userData[key]
  } catch {
    return defaultValue
  }
  return defaultValue
}

function writeLocalStorage(key, value) {
  const userInfo = KeycloakService.getUserInfo()
  const current = JSON.parse(localStorage.getItem(userInfo.id) || '{}')
  current[key] = value
  localStorage.setItem(userInfo.id, JSON.stringify(current))
}

/**
 * Composable used to interact with the local storage
 * @param setting Setting from the Settings object
 * @returns {{get: (function(): *), set: set}} Get and Set functions
 */
export default function useSettings(setting) {
  function get() {
    return readLocalStorage(setting.key, setting.default)
  }

  function set(value) {
    writeLocalStorage(setting.key, value)
  }

  return { get, set }
}
