import { ref } from 'vue'
import Keycloak from 'keycloak-js'
import type { User } from '@/types/api-types'
import ROLE from '@/lib/role.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'

let keycloakInitPromise: Promise<any> | null = null
const isLoggedIn = ref<boolean>(false)
const user = ref<User | null>(null)

const redirectUri: string = `${import.meta.env.VITE_BASE_URL}/home`
const keycloak = new Keycloak({
  url: import.meta.env.VITE_AUTH_HOST,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT,
})

keycloak.onTokenExpired = () => {
  keycloak.updateToken(5).catch(doLogout)
}

function initKeycloak(
  onSuccess: (authenticated: boolean) => void,
  onError: (error: any) => void,
): void {
  keycloakInitPromise = keycloak
    .init({
      onLoad: 'check-sso',
      checkLoginIframe: false,
      silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
    })
    .then(async (authenticated) => {
      if (authenticated) user.value = await HikeSafeService.getUser()
      else user.value = null
      isLoggedIn.value = authenticated
      onSuccess(authenticated)
    })
    .catch(onError)
}

function waitUntilReady(): Promise<any> {
  return keycloakInitPromise ?? Promise.resolve(false)
}

function doLogin(): void {
  keycloak.login({ redirectUri }).then(async () => {
    user.value = await HikeSafeService.getUser()
    isLoggedIn.value = true
  })
}

function doLogout(): void {
  keycloak.logout({ redirectUri }).then(() => (isLoggedIn.value = false))
}

function getAccessToken(): string | undefined {
  return keycloak.token
}

function updateToken(successCallback: () => void): void {
  keycloak.updateToken(5).then(successCallback).catch(doLogin)
}

export interface UserInfo {
  id: number | undefined
  uuid: string | undefined
  username: string | undefined
  firstName: string | undefined
  lastName: string | undefined
  email: string | undefined
  name: string | undefined
  role: ROLE | undefined
}

function getUserInfo(): UserInfo {
  return {
    id: user.value?.id,
    uuid: keycloak.tokenParsed?.sub,
    username: keycloak.idTokenParsed?.preferred_username as string | undefined,
    firstName: keycloak.idTokenParsed?.given_name as string | undefined,
    lastName: keycloak.idTokenParsed?.family_name as string | undefined,
    email: keycloak.idTokenParsed?.email as string | undefined,
    name: keycloak.idTokenParsed?.name as string | undefined,
    role: user.value?.role,
  }
}

const KeycloakService = {
  isLoggedIn,
  user,
  initKeycloak,
  waitUntilReady,
  doLogin,
  doLogout,
  getAccessToken,
  updateToken,
  getUserInfo,
}

export default KeycloakService
