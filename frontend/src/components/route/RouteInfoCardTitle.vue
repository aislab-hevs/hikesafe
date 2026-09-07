<script setup lang="ts">
import H4Title from '@/components/general/titles/H4Title.vue'

interface RouteInfoCardTitleProps {
  title: string
  icon: string
}

defineProps<RouteInfoCardTitleProps>()
</script>

<template>
  <div class="d-flex align-center ga-2">
    <v-icon :icon color="primary" />
    <H4Title>{{ title }}</H4Title>
  </div>
</template>

<style scoped></style>
