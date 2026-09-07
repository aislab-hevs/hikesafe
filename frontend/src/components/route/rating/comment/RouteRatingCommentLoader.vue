<script setup lang="ts"></script>

<template>
  <div>
    <div class="pa-2 pa-md-4 d-flex ga-3">
      <v-skeleton-loader class="no-margin-loader avatar" type="avatar" />
      <div class="w-100 d-flex flex-column ga-3 justify-space-between">
        <v-skeleton-loader class="no-margin-loader" type="text" width="20%" />
        <v-skeleton-loader class="no-margin-loader" type="text" width="40%" />
      </div>
    </div>
    <v-divider />
  </div>
</template>

<style scoped>
.avatar :deep(.v-skeleton-loader__avatar) {
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
}
</style>
