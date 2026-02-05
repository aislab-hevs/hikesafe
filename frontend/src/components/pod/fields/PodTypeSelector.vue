<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Pod } from '@/types/api-types'
import POD_TYPE, { PodTypeUtils } from '@/lib/pod/pod-type.ts'

const model = defineModel<Pod>()
const selectedType = ref<POD_TYPE>(model.value?.type ?? POD_TYPE.OTHER)

const { t } = useI18n()

const items = computed<{ value: POD_TYPE; title: string }[]>(() =>
  Object.values(POD_TYPE).map((type) => ({
    value: type as POD_TYPE,
    title: t(PodTypeUtils.getTranslationKey(type as POD_TYPE)),
  })),
)

watch(
  () => model.value?.type,
  () => (selectedType.value = model.value?.type ?? POD_TYPE.OTHER),
)

watch(selectedType, () => {
  if (!model.value) return
  model.value.type = selectedType.value
})
</script>

<template>
  <v-select v-model="selectedType" :label="$t('podEditor.podType')" :items hide-details />
</template>

<style scoped></style>
