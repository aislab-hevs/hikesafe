<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { RouteChoice } from '@/lib/route-choices.ts'

interface RouteFieldProps {
  label: string
  type: string
  items?: RouteChoice[]
  suffix?: string
  error?: boolean
}

const model = defineModel<string | number | null>({ required: true })
const props = withDefaults(defineProps<RouteFieldProps>(), { error: false })

const { t } = useI18n()

const computedLabel = computed<string>(() => t(`fieldNames.${props.label}`))
const computedItems = computed<{ value: number; title: string }[]>(() => {
  if (!props.items) return []
  return props.items.map((item) => ({ value: item.value, title: t(item.key) }))
})
</script>

<template>
  <v-text-field
    v-if="type === 'text-field'"
    v-model="model"
    :label="computedLabel"
    :error
    hide-details
  />
  <v-select
    v-else-if="type === 'select'"
    v-model="model"
    :label="computedLabel"
    :items="computedItems"
    :error
    hide-details
  />
  <v-number-input
    v-else-if="type === 'number'"
    v-model="model as number"
    :min="0"
    :suffix
    control-variant="hidden"
    :label="computedLabel"
    :error
    hide-details
  />
</template>

<style scoped></style>
