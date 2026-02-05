<script setup lang="ts">
import { useLocale } from 'vuetify'
import useSettings, { Settings } from '@/composables/useSettings.ts'
import { supportedLanguages } from '@/translations/general.ts'

const { current } = useLocale()
const setting = useSettings(Settings.Language)

function changeLocale(locale: string): void {
  current.value = locale
  setting.set(locale)
}
</script>

<template>
  <v-menu>
    <template #activator="{ props }">
      <v-btn v-bind="props">{{ current }}</v-btn>
    </template>
    <v-list>
      <v-list-item
        v-for="lang in supportedLanguages"
        :key="lang"
        :value="lang"
        @click="changeLocale(lang)"
      >
        <template #title>
          {{ lang.toUpperCase() }}
        </template>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<style scoped></style>
