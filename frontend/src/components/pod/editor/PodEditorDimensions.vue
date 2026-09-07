<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import H2Title from '@/components/general/titles/H2Title.vue'
import PodEditorSection, {
  type PodEditorSectionProps,
} from '@/components/pod/editor/PodEditorSection.vue'

interface ExpansionPanel {
  title: string
  value: number
  sections: PodEditorSectionProps[]
}

const { t } = useI18n()

const panels = ref<number[]>([0, 1, 2])

const technicalSections = computed<PodEditorSectionProps[]>(() => [
  {
    levels: [
      'irregularLevel',
      'instabilityLevel',
      'slipperinessLevel',
      'obstacleHeightLevel',
      'longitudinalGradientLevel',
    ],
  },
  {
    title: t('podChoices.dimensions.otherFactorsTechnical'),
    features: ['isNarrow', 'hasSteepTransversalIncline'],
  },
  {
    title: t('podChoices.dimensions.helpForHands'),
    features: ['hasHandHelp'],
  },
  {
    title: t('podChoices.dimensions.technicalEquipment'),
    features: ['hasSafetyGuardrail', 'hasRopes'],
  },
])

const dangerSections = computed<PodEditorSectionProps[]>(() => [
  {
    levels: [
      'widthLevel',
      'longitudinalGradientDangerLevel',
      'downstreamSlopeGradient',
      'downstreamSlopeLength',
    ],
  },
  {
    title: t('podChoices.dimensions.otherFactorsDanger'),
    features: [
      'isRidge',
      'hasUpstreamObstacle',
      'isSlopeTowardsFall',
      'isPoorlyMarked',
      'hasSpecialImpactSituation',
      'probableImpact',
    ],
  },
  {
    title: t('podChoices.dimensions.pathEnvironment'),
    features: ['isForestPath'],
  },
])

const otherSections = computed<PodEditorSectionProps[]>(() => [
  {
    features: ['hasBridges', 'isVertigo', 'hasStairs', 'hasLadders', 'hasIcyPassage', 'hasStream'],
  },
])

const expansionPanels = computed<ExpansionPanel[]>(() => [
  {
    title: t('podChoices.dimensions.technicalDimensions'),
    value: 0,
    sections: technicalSections.value,
  },
  { title: t('podChoices.dimensions.dangerDimensions'), value: 1, sections: dangerSections.value },
  { title: t('podChoices.dimensions.otherDimensions'), value: 2, sections: otherSections.value },
])
</script>

<template>
  <v-expansion-panels v-model="panels" multiple variant="accordion">
    <v-expansion-panel v-for="panel in expansionPanels" :key="panel.value" :value="panel.value">
      <v-expansion-panel-title>
        <H2Title>{{ panel.title }}</H2Title>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <div class="d-flex flex-column ga-3">
          <PodEditorSection
            v-for="section in panel.sections"
            :key="section.title"
            v-bind="section"
          />
        </div>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<style scoped></style>
