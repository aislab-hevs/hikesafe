import { defineStore } from 'pinia'
import { ref } from 'vue'
import useSettings, { Settings } from '@/composables/useSettings.js'

const { get, set } = useSettings(Settings.RouteEvaluation)
const evaluation = ref(get())

export const useRouteEvaluationStore = defineStore('routeEvaluation', () => {
  function setEvaluation(value) {
    set(value)
    evaluation.value = value
  }

  return { evaluation, setEvaluation }
})
