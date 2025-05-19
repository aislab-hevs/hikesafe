import { ref } from 'vue'

const appbarRef = ref()
export default function useAppbar() {
  return { appbarRef }
}
