import KeycloakService from '@/service/KeycloakService.ts'

interface SettingField {
  key: string
  default: string
  global?: boolean
}

interface SettingsType {
  Theme: SettingField
  Language: SettingField
  RouteEvaluation: SettingField
}

export const Settings: SettingsType = {
  Theme: {
    key: 'theme',
    default: 'dark',
    global: true,
  },
  Language: {
    key: 'language',
    default: 'en',
    global: true,
  },
  RouteEvaluation: {
    key: 'routeEvaluation',
    default: 'technicalLevel',
  },
}

function getLocalStorageKey(global: boolean): string {
  if (global) return 'settings'
  const userInfo = KeycloakService.getUserInfo()
  return userInfo.uuid ?? 'undefined'
}

export function readLocalStorage(
  key: string,
  defaultValue: string,
  global: boolean = false,
): string {
  try {
    const userData = JSON.parse(localStorage.getItem(getLocalStorageKey(global))!)
    if (userData !== null && userData[key] !== undefined) return userData[key]
  } catch {
    return defaultValue
  }
  return defaultValue
}

function writeLocalStorage(key: string, value: string, global: boolean = false): void {
  const storageKey = getLocalStorageKey(global)
  const current = JSON.parse(localStorage.getItem(storageKey) || '{}')
  current[key] = value
  localStorage.setItem(storageKey, JSON.stringify(current))
}

/**
 * Composable used to interact with the local storage
 * @param setting {SettingField} Setting from the Settings object
 * @returns Get and Set functions
 */
export default function useSettings(setting: SettingField): {
  get: () => string
  set: (value: string) => void
} {
  function get(): string {
    return readLocalStorage(setting.key, setting.default, setting.global)
  }

  function set(value: string): void {
    writeLocalStorage(setting.key, value, setting.global)
  }

  return { get, set }
}
