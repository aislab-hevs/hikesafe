<script setup>
defineProps({
  folder: { type: String, required: true },
  level: { type: Number, required: true },
})
</script>

<template>
  <img :src="`/public/level-icons/${folder}/${level}.png`" :alt="`${folder}-${level}`" />
</template>

<style scoped></style>
