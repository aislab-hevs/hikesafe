<script setup lang="ts">
import { useRouter } from 'vue-router'
import { mdiAlert } from '@mdi/js'

const router = useRouter()

function backToHomeScreen(): void {
  router.push('/home')
}
</script>

<template>
  <div class="invalid d-flex flex-column align-center ga-3">
    <v-icon :icon="mdiAlert" size="40" />
    <div>
      <strong>{{ $t('routeOverview.routeDoesNotExist') }}</strong>
    </div>
    <v-btn color="primary" @click="backToHomeScreen()">{{ $t('general.backToHomeScreen') }}</v-btn>
  </div>
</template>

<style scoped>
.invalid {
  align-self: center;
  text-align: center;
}
</style>

<style>
main:has(> .invalid) {
  justify-content: center;
}

.invalid strong {
  font-size: 20px;
}
</style>
