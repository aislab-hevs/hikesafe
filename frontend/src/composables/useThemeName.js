import { useTheme } from 'vuetify'
import { computed } from 'vue'

export default function useThemeName() {
  const theme = useTheme()
  const name = computed(() => (theme.global.current.value.dark ? 'dark' : 'light'))
  return { name }
}
