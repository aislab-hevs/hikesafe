import Keycloak from 'keycloak-js'
import { ref } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'

const isLoggedIn = ref(false)
const userRole = ref({ id: 1 })

export const Roles = {
  User: 1,
  Admin: 2,
  Beginner: 3,
  Advanced: 4,
  Expert: 5,
}

const keycloak = new Keycloak({
  url: import.meta.env.VITE_AUTH_HOST,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT,
})

keycloak.onTokenExpired = () => {
  keycloak.updateToken(5).catch(() => {
    doLogout()
  })
}

const initKeycloak = (onSuccess, onError) => {
  keycloak
    .init({
      onLoad: 'check-sso',
      checkLoginIframe: false,
      silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
    })
    .then(async (authenticated) => {
      if (authenticated) userRole.value = await HikeSafeService.getUserRole()
      else userRole.value = { id: Roles.User }
      isLoggedIn.value = authenticated
      onSuccess(authenticated)
    })
    .catch((error) => {
      onError(error)
    })
}

const doLogin = () => {
  keycloak.login({ redirectUri: `${import.meta.env.VITE_BASE_URL}/home` }).then(async () => {
    userRole.value = await HikeSafeService.getUserRole()
    isLoggedIn.value = true
  })
}

const doLogout = () => {
  keycloak
    .logout({ redirectUri: `${import.meta.env.VITE_BASE_URL}/home` })
    .then(() => (isLoggedIn.value = false))
}

const getAccessToken = () => keycloak.token

const updateToken = (successCallback) =>
  keycloak.updateToken(5).then(successCallback).catch(doLogin)

const getUserInfo = () => ({
  id: keycloak.tokenParsed?.sub,
  username: keycloak.idTokenParsed?.preferred_username,
  firstName: keycloak.idTokenParsed?.given_name,
  lastName: keycloak.idTokenParsed?.family_name,
  email: keycloak.idTokenParsed?.email,
  name: keycloak.idTokenParsed?.name,
})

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
