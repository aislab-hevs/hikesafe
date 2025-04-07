import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSidebarStore = defineStore('sidebar', () => {
  const rail = ref(true)

  function toggleOpen() {
    rail.value = !rail.value
  }

  return { rail, toggleOpen }
})
