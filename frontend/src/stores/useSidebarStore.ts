import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useDisplay } from 'vuetify/framework'

export const useSidebarStore = defineStore('sidebar', () => {
  const { mdAndUp } = useDisplay()

  const open = ref<boolean>(mdAndUp.value)

  function toggleOpen(): void {
    open.value = !open.value
  }

  return { open, toggleOpen }
})
