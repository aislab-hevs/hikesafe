<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { mdiAccount } from '@mdi/js'
import KeycloakService from '@/service/KeycloakService.ts'
import useColorHash from '@/composables/useColorHash.ts'

const router = useRouter()
const { t } = useI18n()
const items = computed<{ title: string; click: () => void }[]>(() => {
  if (KeycloakService.isLoggedIn.value) {
    return [
      { title: t('general.logout'), click: KeycloakService.doLogout },
      { title: t('savedRoutes.title'), click: () => router.push('/saved-routes') },
    ]
  } else {
    return [{ title: t('general.login'), click: KeycloakService.doLogin }]
  }
})

const userInitials = computed<string>(() => {
  if (KeycloakService.isLoggedIn.value) {
    const { firstName, lastName } = KeycloakService.getUserInfo()
    return `${firstName?.charAt(0)}${lastName?.charAt(0)}`.toUpperCase()
  }
  return ''
})

const { color, colorDark } = useColorHash(() => userInitials.value)
</script>

<template>
  <v-hover>
    <template #default="{ isHovering, props }">
      <v-avatar
        id="avatar"
        v-bind="props"
        :color="isHovering ? colorDark : color"
        :text="userInitials"
        :icon="KeycloakService.isLoggedIn.value ? '' : mdiAccount"
      />
    </template>
  </v-hover>
  <v-menu activator="#avatar">
    <v-list>
      <v-list-item v-for="(item, index) in items" :key="index" :value="index" @click="item.click()">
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
