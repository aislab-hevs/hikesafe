import { ref } from 'vue'

export const dialogOpen = ref<boolean>(false)
export const dialogTitleKey = ref<string>()
export const dialogContentKey = ref<string>()
export const onDialogAccepted = ref<() => void>()

export default function useConfirm(): {
  openDialog: (titleKey: string, contentKey: string, onAccepted: () => void) => void
  closeDialog: () => void
} {
  function openDialog(titleKey: string, contentKey: string, onAccepted: () => void): void {
    dialogOpen.value = true
    dialogTitleKey.value = titleKey
    dialogContentKey.value = contentKey
    onDialogAccepted.value = onAccepted
  }

  function closeDialog(): void {
    dialogOpen.value = false
    dialogTitleKey.value = undefined
    onDialogAccepted.value = undefined
  }

  return { openDialog, closeDialog }
}
