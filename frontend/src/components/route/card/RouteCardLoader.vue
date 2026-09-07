<script setup lang="ts"></script>

<template>
  <v-card class="flex-shrink-0 pa-3" border elevation="0">
    <div class="mb-2 d-flex justify-space-between">
      <v-skeleton-loader class="no-margin-loader" type="text" height="24" width="40%" />
      <v-skeleton-loader class="no-margin-loader" type="text" height="24" width="15%" />
    </div>
    <div class="d-flex ga-1">
      <v-skeleton-loader class="no-margin-loader small-button" type="button" width="24px" />
      <v-skeleton-loader class="no-margin-loader small-button" type="button" width="24px" />
      <v-skeleton-loader class="no-margin-loader small-button" type="button" width="24px" />
      <v-skeleton-loader class="ml-auto no-margin-loader" type="text" height="20" width="50%" />
    </div>
  </v-card>
</template>

<style scoped>
.small-button :deep(.v-skeleton-loader__button) {
  height: 20px;
  width: 100%;
  min-width: 0;
}
</style>
