<script setup lang="ts">
import H2Title from '@/components/general/titles/H2Title.vue'
import UserList from '@/components/user/UserList.vue'
</script>

<template>
  <div class="ma-3 h-100">
    <div ref="title" class="d-flex justify-space-between align-center mb-3">
      <H2Title>{{ $t('userManagement.title') }}</H2Title>
    </div>
    <UserList />
  </div>
</template>

<style scoped></style>
