import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/types/api-types'
import HikeSafeService from '@/service/HikeSafeService.ts'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const loading = ref<boolean>(false)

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

  function $reset(): void {
    users.value = []
    loading.value = false
  }

  return { users, loading, loadUsers, getUserById, getFormattedUserById, $reset }
})
