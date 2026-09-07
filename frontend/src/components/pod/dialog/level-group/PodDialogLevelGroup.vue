<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import type { PodFeature, PodLevel } from '@/lib/pod/pod-choices.ts'
import PodDialogLevelGroupContent from '@/components/pod/dialog/level-group/PodDialogLevelGroupContent.vue'

interface PodDialogLevelGroupProps {
  pod: Pod
  group: 'technical' | 'danger' | 'other'
  collapsable?: boolean
}

interface Groups {
  technical: GroupData
  danger: GroupData
  other: GroupData
}

export interface GroupData {
  color: string
  levels?: PodLevel[]
  features?: {
    title?: string
    features: PodFeature[]
  }[]
}

withDefaults(defineProps<PodDialogLevelGroupProps>(), { collapsable: false })

const groups: Groups = {
  technical: {
    color: 'orange',
    levels: [
      'irregularLevel',
      'instabilityLevel',
      'slipperinessLevel',
      'obstacleHeightLevel',
      'longitudinalGradientLevel',
    ],
    features: [
      {
        title: 'otherFactorsTechnical',
        features: ['isNarrow', 'hasSteepTransversalIncline'],
      },
      {
        title: 'helpForHands',
        features: ['hasHandHelp'],
      },
      {
        title: 'technicalEquipment',
        features: ['hasSafetyGuardrail', 'hasRopes'],
      },
    ],
  },
  danger: {
    color: 'red',
    levels: [
      'widthLevel',
      'longitudinalGradientDangerLevel',
      'downstreamSlopeGradient',
      'downstreamSlopeLength',
    ],
    features: [
      {
        title: 'otherFactorsDanger',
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
        title: 'pathEnvironment',
        features: ['isForestPath'],
      },
    ],
  },
  other: {
    color: 'secondary',
    features: [
      {
        features: [
          'hasBridges',
          'isVertigo',
          'hasStairs',
          'hasLadders',
          'hasIcyPassage',
          'hasStream',
        ],
      },
    ],
  },
}
</script>

<template>
  <template v-if="collapsable">
    <v-expansion-panel :value="group">
      <v-expansion-panel-title class="d-flex align-center">
        <v-sheet :color="groups[group].color" width="6" height="36" rounded="pill" />
        <div class="text-title-large py-1 pl-3">{{ $t(`podDialog.${group}`) }}</div>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <PodDialogLevelGroupContent :pod :group-data="groups[group]" />
      </v-expansion-panel-text>
    </v-expansion-panel>
  </template>
  <template v-else>
    <div>
      <div class="text-title-large pb-1">{{ $t(`podDialog.${group}`) }}</div>
      <v-divider class="pb-1" :color="groups[group].color" opacity="1" thickness="2" />
      <PodDialogLevelGroupContent :pod :group-data="groups[group]" />
    </div>
  </template>
</template>

<style scoped></style>
