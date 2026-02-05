import { computed, type ComputedRef } from 'vue'
import { type ThemeInstance, useTheme } from 'vuetify'

export default function useThemeName(): { name: ComputedRef<'dark' | 'light'> } {
  const theme: ThemeInstance = useTheme()

  const name = computed<'dark' | 'light'>(() =>
    theme.global.current.value.dark ? 'dark' : 'light',
  )

  return { name }
}
