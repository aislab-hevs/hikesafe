<script setup>
import { useTheme } from 'vuetify'
import AvatarButton from './AvatarButton.vue'
import { useSidebarStore } from '@/stores/useSidebarStore.js'
import { mdiWeatherNight, mdiWhiteBalanceSunny } from '@mdi/js'
import useAppbar from '@/composables/useAppbar.js'

const theme = useTheme()
const sidebarStore = useSidebarStore()
const { appbarRef } = useAppbar()

const toggleTheme = () => {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}
</script>

<template>
  <v-app-bar ref="appbarRef">
    <v-app-bar-nav-icon @click="sidebarStore.toggleOpen" />
    <v-app-bar-title>Hikesafe</v-app-bar-title>
    <template #append>
      <v-btn
        class="icon"
        :icon="theme.global.current.value.dark ? mdiWhiteBalanceSunny : mdiWeatherNight"
        @click="toggleTheme"
      />
      <AvatarButton />
    </template>
  </v-app-bar>
</template>

<style scoped>
.icon {
  margin-right: 1rem;
}
</style>
