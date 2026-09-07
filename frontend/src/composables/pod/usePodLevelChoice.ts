import { computed, type MaybeRefOrGetter, toValue } from 'vue'
import RouteChoices, { type BaseLevel, type RouteChoice } from '@/lib/route-choices.ts'
import PodChoices, { type PodChoice, type PodLevel } from '@/lib/pod/pod-choices.ts'
import type { Pod } from '@/types/api-types'

export default function usePodLevelChoice(
  pod: MaybeRefOrGetter<Pod>,
  podLevel: MaybeRefOrGetter<BaseLevel | PodLevel>,
) {
  const isBaseLevel = computed<boolean>(
    () => toValue(podLevel) == 'technicalLevel' || toValue(podLevel) == 'riskLevel',
  )

  const choices = computed<RouteChoice[] | PodChoice[]>(() => {
    if (isBaseLevel.value) return RouteChoices.getChoiceForLevel(toValue(podLevel) as BaseLevel)
    return PodChoices.getChoicesForLevel(toValue(podLevel) as PodLevel)
  })

  const choiceIndex = computed<number>(() => toValue(pod)[toValue(podLevel)] - 1)
  const description = computed<string>(() => choices.value[choiceIndex.value]!.key)

  const titleKey = computed<string>(() => {
    if (isBaseLevel.value) return `fieldNames.${toValue(podLevel)}`
    return `podChoices.title.${toValue(podLevel)}`
  })

  return { choices, choiceIndex, description, titleKey }
}
