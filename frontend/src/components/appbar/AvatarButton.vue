<script setup>
import KeycloakService from '@/service/KeycloakService.js'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { mdiAccount } from '@mdi/js'

const router = useRouter()
let items

if (KeycloakService.isLoggedIn.value) {
  items = [
    { title: 'Logout', click: KeycloakService.doLogout },
    { title: 'Saved Routes', click: () => router.push('/saved-routes') },
  ]
} else {
  items = [{ title: 'Login', click: KeycloakService.doLogin }]
}

const userInitials = computed(() => {
  if (KeycloakService.isLoggedIn.value) {
    const { firstName, lastName } = KeycloakService.getUserInfo()
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }
  return ''
})
</script>

<template>
  <v-hover>
    <template #default="{ isHovering, props }">
      <v-avatar
        id="avatar"
        v-bind="props"
        :class="isHovering ? `bg-secondary-darken-1` : 'bg-secondary'"
        :text="userInitials"
        :icon="KeycloakService.isLoggedIn.value ? '' : mdiAccount"
      />
    </template>
  </v-hover>
  <v-menu activator="#avatar">
    <v-list>
      <v-list-item v-for="(item, index) in items" :key="index" :value="index" @click="item.click">
        <v-list-item-title>{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<style scoped>
#avatar {
  margin-right: 1rem;
}
</style>
