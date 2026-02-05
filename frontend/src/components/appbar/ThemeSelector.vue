<script setup lang="ts">
import { useTheme } from 'vuetify/framework'
import { mdiWeatherNight, mdiWhiteBalanceSunny } from '@mdi/js'
import useSettings, { Settings } from '@/composables/useSettings.ts'

const theme = useTheme()
const setting = useSettings(Settings.Theme)

function toggleTheme(): void {
  theme.toggle()
  setting.set(theme.global.name.value)
}
</script>

<template>
  <v-btn
    :icon="theme.global.current.value.dark ? mdiWhiteBalanceSunny : mdiWeatherNight"
    @click="toggleTheme"
  />
</template>

<style scoped></style>
