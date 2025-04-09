import Keycloak from 'keycloak-js'
import { ref } from 'vue'

const isLoggedIn = ref(false)

const keycloak = new Keycloak({
  url: import.meta.env.VITE_AUTH_HOST,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT,
})

keycloak.onTokenExpired = () => {
  console.log('tokenExpired')
  keycloak.updateToken(1).catch(() => {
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
    .then((authenticated) => {
      isLoggedIn.value = authenticated
      onSuccess(authenticated)
    })
    .catch((error) => {
      onError(error)
    })
}

const doLogin = () => {
  keycloak
    .login({ redirectUri: `${import.meta.env.VITE_BASE_URL}/home` })
    .then(() => (isLoggedIn.value = true))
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
  initKeycloak,
  doLogin,
  doLogout,
  getAccessToken,
  updateToken,
  getUserInfo,
}

export default KeycloakService
