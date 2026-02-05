<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import KeycloakService from '@/service/KeycloakService.ts'
import AlertPage from '@/pages/AlertPage.vue'
import AppBar from '@/components/appbar/AppBar.vue'
import ConfirmDialog from '@/components/general/ConfirmDialog.vue'
import MessageSnackbar from '@/components/MessageSnackbar.vue'
import SidebarComponent from '@/components/sidebar/SidebarComponent.vue'

const loaded = ref<boolean>(false)
const success = ref<boolean>(false)

KeycloakService.initKeycloak(
  () => {
    loaded.value = true
    success.value = true
  },
  () => (loaded.value = true),
)
</script>

<template>
  <v-app id="app-root">
    <template v-if="success">
      <AppBar />
      <SidebarComponent />
      <v-main id="main">
        <RouterView />
      </v-main>
      <MessageSnackbar />
      <ConfirmDialog />
    </template>
    <AlertPage v-if="loaded && !success" />
  </v-app>
</template>

<style scoped>
#app-root {
  overflow-y: hidden;
}

#main {
  display: flex;
  flex-direction: column;
}
</style>
