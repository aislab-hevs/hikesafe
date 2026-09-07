import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { defineStore } from 'pinia'
import type { User } from '@/types/api-types'
import ROLE from '@/lib/role.ts'
import HikeSafeService from '@/service/HikeSafeService.ts'
import useSnackbar from '@/composables/useSnackbar.ts'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref<boolean>(false)

  const { t } = useI18n()
  const { sendMessage, sendErrorMessage } = useSnackbar()

  async function loadUsers(): Promise<void> {
    try {
      loading.value = true
      users.value = await HikeSafeService.getAllUsers()
    } finally {
      loading.value = false
    }
  }

  function getUserById(id: number): User | undefined {
    return users.value.find((user: User) => user.id == id)
  }

  function getFormattedUserById(id: number): string | undefined {
    const user: User | undefined = getUserById(id)
    if (!user) return undefined
    return `${user.firstname} ${user.lastname}`
  }

  async function assignRole(user: User, role: ROLE) {
    const success: boolean = await HikeSafeService.assignUserRole(user.id, role)
    if (!success) {
      sendErrorMessage(t('userManagement.updateFailed'))
      return
    }

    const index = users.value.findIndex((u: User) => u.id == user.id)
    if (index === -1) return
    users.value[index]!.role = role

    sendMessage(t('userManagement.successfulUpdate'))
  }

  function $reset(): void {
    users.value = []
    loading.value = false
  }

  return { users, loading, loadUsers, getUserById, getFormattedUserById, assignRole, $reset }
})
