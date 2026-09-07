<script setup lang="ts">
import type { Pod } from '@/types/api-types'
import type { GroupData } from '@/components/pod/dialog/level-group/PodDialogLevelGroup.vue'
import PodDialogFeatureField from '@/components/pod/dialog/PodDialogFeatureField.vue'
import PodDialogLevelField from '@/components/pod/dialog/PodDialogLevelField.vue'

interface PodDialogLevelGroupContentProps {
  pod: Pod
  groupData: GroupData
}

defineProps<PodDialogLevelGroupContentProps>()
</script>

<template>
  <div>
    <div v-if="groupData.levels" class="mb-3">
      <PodDialogLevelField v-for="podLevel in groupData.levels" :key="podLevel" :pod :podLevel />
    </div>
    <div v-for="(featureObject, index) in groupData.features" :key="index">
      <div v-if="featureObject.title" class="feature-group-title text-title-small opacity-80">
        {{ $t(`podChoices.dimensions.${featureObject.title}`) }}
      </div>
      <PodDialogFeatureField
        v-for="(feature, index) in featureObject.features"
        :key="index"
        :pod
        :feature
        :color="groupData.color"
      />
    </div>
  </div>
</template>

<style scoped>
.feature-group-title {
  text-transform: uppercase;
}
</style>
