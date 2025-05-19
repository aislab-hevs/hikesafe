<script setup>
import RouteIndicators from '@/components/route/RouteIndicators.vue'
import useThemeName from '@/composables/useThemeName.js'
import { useRouter } from 'vue-router'
import LevelIcon from '@/components/general/LevelIcon.vue'

const props = defineProps({ route: { type: Object, required: true } })

const { name } = useThemeName()
const router = useRouter()
const icons = [
  { folder: 'physical', level: props.route.physicalLevel },
  { folder: 'technical', level: props.route.technicalLevel },
  { folder: 'risk', level: props.route.riskLevel },
]
</script>

<template>
  <v-card :class="`card-${name}`" class="card pa-3" @click="router.push(`/route/${route.id}`)">
    <h4>{{ route.name }}</h4>
    <div class="d-flex ga-2 my-1">
      <LevelIcon
        v-for="icon in icons"
        :key="icon.folder"
        :level="icon.level"
        :folder="icon.folder"
        style="height: 24px"
      />
    </div>
    <div class="d-flex ga-3">
      <RouteIndicators :route="route" />
    </div>
  </v-card>
</template>

<style scoped>
.card-light:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
.card-dark {
  background-color: rgba(255, 255, 255, 0.1);
}
.card-dark:hover {
  background-color: rgba(255, 255, 255, 0.15);
}
.card:hover {
  cursor: pointer;
}
</style>
