import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSidebarStore = defineStore('sidebar', () => {
  const rail = ref<boolean>(true)

  function toggleOpen(): void {
    rail.value = !rail.value
  }

  return { rail, toggleOpen }
})
