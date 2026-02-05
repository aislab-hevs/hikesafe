import { ref } from 'vue'

export const open = ref<boolean>(false)
export const message = ref<string>('')
export const color = ref<string>('success')

export default function useSnackbar(): {
  sendMessage: (message: string) => void
  sendWarningMessage: (message: string) => void
  sendErrorMessage: (message: string) => void
} {
  function sendMessage(snackMessage: string): void {
    open.value = true
    message.value = snackMessage
    color.value = 'success'
  }

  function sendWarningMessage(snackMessage: string): void {
    open.value = true
    message.value = snackMessage
    color.value = 'warning'
  }

  function sendErrorMessage(snackMessage: string): void {
    open.value = true
    message.value = snackMessage
    color.value = 'error'
  }

  return { sendMessage, sendWarningMessage, sendErrorMessage }
}
