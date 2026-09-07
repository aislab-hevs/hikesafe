<script setup lang="ts">
import { computed, onUnmounted, toRaw, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { mdiAccount, mdiArrowLeft, mdiContentSave, mdiDelete } from '@mdi/js'
import type { Pod, User } from '@/types/api-types'
import useConfirm from '@/composables/useConfirm.ts'
import { usePodEditorStore } from '@/stores/usePodEditorStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import H2Title from '@/components/general/titles/H2Title.vue'
import H4Title from '@/components/general/titles/H4Title.vue'
import PodTypeSelector from '@/components/pod/fields/PodTypeSelector.vue'
import PodDescriptionField from '@/components/pod/fields/PodDescriptionField.vue'
import KpiCard from '@/components/general/kpi/KpiCard.vue'
import PodLocationMap from '@/components/pod/fields/PodLocationMap.vue'
import PodEditorDimensions from '@/components/pod/editor/PodEditorDimensions.vue'
import PodStatusSelector from '@/components/pod/fields/PodStatusSelector.vue'
import PodBaseLevelSelector from '@/components/pod/fields/PodBaseLevelSelector.vue'
import PodImageCarousel from '@/components/pod/PodImageCarousel.vue'

interface PodEditorProps {
  pod: Pod | null
}

interface PodEditorEmits {
  save: [Pod]
}

const model = defineModel<boolean>({ default: false })
const props = defineProps<PodEditorProps>()
const emit = defineEmits<PodEditorEmits>()

const { openDialog } = useConfirm()
const { t } = useI18n()

const podEditorStore = usePodEditorStore()
const userStore = useUserStore()
const { tempPod } = storeToRefs(podEditorStore)
const titleSection = useTemplateRef('titleSection')

const owner = computed<string>(() => {
  if (!tempPod.value) return t('general.unknownUser')
  const user: User | undefined = userStore.getUserById(tempPod.value.userId)

  if (!user) return t('general.unknownUser')
  return `${user.firstname} ${user.lastname}`
})

const height = computed<string>(() => `calc(100vh - ${titleSection.value?.offsetHeight}px - 24px)`)

watch(model, () => {
  if (model.value && props.pod) podEditorStore.setPod(toRaw(props.pod))
})

function save(): void {
  podEditorStore.updatePod()
  model.value = false
  emit('save', structuredClone(toRaw(tempPod.value)) as Pod)
}

function remove(): void {
  openDialog('podEditor.deletePod', 'podEditor.deletePodContent', () => {
    podEditorStore.deletePod()
    model.value = false
  })
}

function close(): void {
  model.value = false
}

onUnmounted(() => {
  podEditorStore.$reset()
  podEditorStore.$dispose()
})
</script>

<template>
  <v-overlay
    v-model="model"
    :close-on-content-click="false"
    :close-on-back="false"
    class="w-100 h-100"
  >
    <div class="container pa-3 d-flex flex-column">
      <div ref="titleSection" class="d-flex justify-end align-center ga-3">
        <v-icon-btn :icon="mdiArrowLeft" @click="close" />
        <H2Title>{{ $t('missions.editPod') }}</H2Title>
        <H4Title class="mr-auto">ID: {{ pod?.id }}</H4Title>
        <v-btn color="error" :prepend-icon="mdiDelete" @click="remove()">{{
          $t('podEditor.deletePod')
        }}</v-btn>
        <v-btn
          color="primary"
          :prepend-icon="mdiContentSave"
          :disabled="!podEditorStore.podChanged"
          @click="save()"
        >
          {{ $t('general.save') }}
        </v-btn>
      </div>
      <v-divider class="mt-3" />
      <div v-if="tempPod && titleSection" class="d-flex">
        <div
          class="left pr-3 pt-3 pb-3 d-flex flex-column ga-3 overflow-y-auto"
          :style="{ height }"
        >
          <KpiCard
            class="flex-0-0"
            :title="$t('general.owner')"
            :content="owner"
            :icon="mdiAccount"
          />
          <PodTypeSelector v-model="tempPod" />
          <PodDescriptionField v-model="tempPod" />
          <v-divider />
          <PodLocationMap v-model="tempPod" />
          <v-divider />
          <PodImageCarousel :pod="tempPod" use-private-image />
        </div>
        <v-divider vertical />
        <div
          class="right pl-3 pt-3 pb-3 d-flex flex-column ga-3 overflow-y-auto"
          :style="{ height }"
        >
          <div class="d-flex flex-column ga-3">
            <PodStatusSelector v-model="tempPod" />
            <div class="d-flex ga-3 w-100">
              <PodBaseLevelSelector
                v-model="tempPod"
                level-name="technicalLevel"
                class="flex-1-1-0"
              />
              <PodBaseLevelSelector v-model="tempPod" level-name="riskLevel" class="flex-1-1-0" />
            </div>
          </div>
          <PodEditorDimensions />
        </div>
      </div>
    </div>
  </v-overlay>
</template>

<style scoped>
.container {
  height: 100vh;
  width: 100vw;
  background-color: rgb(var(--v-theme-surface));
}

.left {
  width: 30%;
}

.right {
  width: 70%;
}
</style>
