/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_URL: string
  readonly VITE_BACKEND_URL: string
  readonly VITE_AUTH_HOST: string
  readonly VITE_KEYCLOAK_REALM: string
  readonly VITE_KEYCLOAK_CLIENT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
