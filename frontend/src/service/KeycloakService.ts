import { ref } from 'vue'
import Keycloak from 'keycloak-js'
import ROLE from '@/lib/role.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'

const isLoggedIn = ref<boolean>(false)
const userRole = ref<ROLE>(ROLE.USER)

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
  keycloak
    .init({
      onLoad: 'check-sso',
      checkLoginIframe: false,
      silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
    })
    .then(async (authenticated) => {
      if (authenticated) userRole.value = await HikeSafeService.getUserRole()
      else userRole.value = ROLE.USER
      isLoggedIn.value = authenticated
      onSuccess(authenticated)
    })
    .catch(onError)
}

function doLogin(): void {
  keycloak.login({ redirectUri: `${import.meta.env.VITE_BASE_URL}/home` }).then(async () => {
    userRole.value = await HikeSafeService.getUserRole()
    isLoggedIn.value = true
  })
}

function doLogout(): void {
  keycloak
    .logout({ redirectUri: `${import.meta.env.VITE_BASE_URL}/home` })
    .then(() => (isLoggedIn.value = false))
}

function getAccessToken(): string | undefined {
  return keycloak.token
}

function updateToken(successCallback: () => void): void {
  keycloak.updateToken(5).then(successCallback).catch(doLogin)
}

interface UserInfo {
  id: string | undefined
  username: string | undefined
  firstName: string | undefined
  lastName: string | undefined
  email: string | undefined
  name: string | undefined
}

function getUserInfo(): UserInfo {
  return {
    id: keycloak.tokenParsed?.sub,
    username: keycloak.idTokenParsed?.preferred_username as string | undefined,
    firstName: keycloak.idTokenParsed?.given_name as string | undefined,
    lastName: keycloak.idTokenParsed?.family_name as string | undefined,
    email: keycloak.idTokenParsed?.email as string | undefined,
    name: keycloak.idTokenParsed?.name as string | undefined,
  }
}

const KeycloakService = {
  isLoggedIn,
  userRole,
  initKeycloak,
  doLogin,
  doLogout,
  getAccessToken,
  updateToken,
  getUserInfo,
}

export default KeycloakService
