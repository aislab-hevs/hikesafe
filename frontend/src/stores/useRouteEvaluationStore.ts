import { ref } from 'vue'
import { defineStore } from 'pinia'
import useSettings, { Settings } from '@/composables/useSettings.ts'

const { get, set } = useSettings(Settings.RouteEvaluation)
const evaluation = ref<string>(get())

export const useRouteEvaluationStore = defineStore('routeEvaluation', () => {
  function setEvaluation(value: string): void {
    set(value)
    evaluation.value = value
  }

  return { evaluation, setEvaluation }
})
