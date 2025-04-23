import { ref } from 'vue'

export const open = ref(false)
export const message = ref('')
export const color = ref('success')

export default function useSnackbar() {
  function sendMessage(snackMessage) {
    open.value = true
    message.value = snackMessage
    color.value = 'success'
  }

  function sendWarningMessage(snackMessage) {
    open.value = true
    message.value = snackMessage
    color.value = 'warning'
  }

  function sendErrorMessage(snackMessage) {
    open.value = true
    message.value = snackMessage
    color.value = 'error'
  }

  return { sendMessage, sendWarningMessage, sendErrorMessage }
}
