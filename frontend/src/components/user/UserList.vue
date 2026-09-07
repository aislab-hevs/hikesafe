<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { VDataTable } from 'vuetify/components'
import { storeToRefs } from 'pinia'
import type { User } from '@/types/api-types'
import type ROLE from '@/lib/role.ts'
import KeycloakService from '@/service/KeycloakService.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import RoleSelectorDialog from '@/components/user/RoleSelectorDialog.vue'
import UserRoleChip from '@/components/user/UserRoleChip.vue'

const userStore = useUserStore()
userStore.loadUsers()
const { users, loading } = storeToRefs(userStore)
const { t } = useI18n()

const roleEditorOpen = ref<boolean>(false)
const selectedUser = ref<User | null>(null)
const hoverUser = ref<User | null>(null)
const tableRef = useTemplateRef<InstanceType<typeof VDataTable>>('table')

const height = computed<string>(() => {
  const footer: number =
    tableRef.value?.$el.getElementsByClassName('v-data-table-footer')[0]?.offsetHeight ?? 0
  return `calc(100vh - 133px - ${footer}px)`
})

function onUserSelected(user: User) {
  const userInfo = KeycloakService.getUserInfo()!
  if (userInfo.email === user.email) return

  selectedUser.value = user
  roleEditorOpen.value = true
}

function onMouseEnter(user: User) {
  hoverUser.value = user
}
function onMouseLeave() {
  hoverUser.value = null
}

const headers = computed<{ title: string; key: string }[]>(() => [
  { title: 'ID', key: 'id', width: '0' },
  { title: t('userManagement.firstname'), key: 'firstname', width: '50ch' },
  { title: t('userManagement.lastname'), key: 'lastname', width: '50ch' },
  { title: t('userManagement.email'), key: 'email' },
  { title: t('userManagement.role'), key: 'role', align: 'center' },
])

const hover = computed<boolean>(() => {
  const userInfo = KeycloakService.getUserInfo()!
  if (userInfo.email === hoverUser.value?.email) return false

  return !loading.value
})
</script>

<template>
  <v-card>
    <v-data-table
      ref="table"
      class="unselectable"
      :class="{ noHover: !hover }"
      :items="users"
      :headers
      :height
      :hover
      :loading
      fixed-header
      fixed-footer
      @click:row="(_: any, data: { item: User }) => onUserSelected(data.item)"
      @mouseenter:row="(_: any, data: { item: User }) => onMouseEnter(data.item)"
      @mouseleave:row="onMouseLeave()"
    >
      <template v-slot:loading>
        <div class="d-flex" v-for="column in 10" :key="column">
          <v-skeleton-loader width="50ch" type="text" />
          <v-skeleton-loader width="50ch" type="text" />
          <v-skeleton-loader type="text" class="flex-grow-1" />
          <v-skeleton-loader width="10%" type="text" />
        </div>
      </template>

      <template #item.role="{ value }">
        <UserRoleChip :role="value as ROLE" />
      </template>
    </v-data-table>
    <RoleSelectorDialog v-model="roleEditorOpen" :user="selectedUser" />
  </v-card>
</template>

<style scoped>
.noHover :deep(td) {
  cursor: default;
}
</style>
