<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSidebarStore } from '@/stores/useSidebarStore.ts'
import AvatarButton from '@/components/appbar/AvatarButton.vue'
import LanguageSelector from '@/components/appbar/LanguageSelector.vue'
import ThemeSelector from '@/components/appbar/ThemeSelector.vue'

const sidebarStore = useSidebarStore()
const router = useRouter()

function goToHome(): void {
  router.push('/')
}
</script>

<template>
  <v-app-bar name="app-bar" height="64">
    <v-app-bar-nav-icon @click="sidebarStore.toggleOpen" />
    <v-app-bar-title class="unselectable cursor-pointer" @click="goToHome()"
      >Hikesafe</v-app-bar-title
    >
    <template #append>
      <LanguageSelector />
      <ThemeSelector class="mr-3" />
      <AvatarButton />
    </template>
  </v-app-bar>
</template>

<style scoped>
.icon {
  margin-right: 1rem;
}
</style>
