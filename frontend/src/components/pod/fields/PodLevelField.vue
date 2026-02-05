<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Pod } from '@/types/api-types'
import PodChoices, { type PodLevel } from '@/lib/pod/pod-choices.ts'

interface PodLevelFieldProps {
  levelName: PodLevel
}

const model = defineModel<Pod>()
const props = defineProps<PodLevelFieldProps>()

const { t } = useI18n()

const level = ref<number>(model.value?.[props.levelName] ?? 1)

const items = computed<{ value: number; title: string }[]>(() => {
  return PodChoices.getChoicesForLevel(props.levelName).map((choice) => ({
    value: choice.value,
    title: t(choice.key),
  }))
})

watch(
  () => model.value?.[props.levelName],
  () => (level.value = model.value?.[props.levelName] ?? 1),
)

watch(level, () => {
  if (!model.value) return
  model.value[props.levelName] = level.value
})
</script>

<template>
  <v-select v-model="level" :label="$t(`podChoices.title.${levelName}`)" :items hide-details />
</template>

<style scoped></style>
