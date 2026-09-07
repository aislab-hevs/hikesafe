<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import type { RouteRatingCommentEmits } from '@/components/route/rating/comment/RouteRatingComment.vue'

defineEmits<RouteRatingCommentEmits>()

const { mdAndUp, smAndDown } = useDisplay()

const cssClass = computed<{ [key: string]: boolean }>(() => ({
  'font-weight-bold': mdAndUp.value,
  'flex-1-1-0': smAndDown.value,
}))
const variant = computed<'text' | 'outlined'>(() => (mdAndUp.value ? 'text' : 'outlined'))
const size = computed<'small' | 'default'>(() => (mdAndUp.value ? 'small' : 'default'))
const density = computed<'comfortable' | 'default'>(() =>
  mdAndUp.value ? 'comfortable' : 'default',
)
</script>

<template>
  <div class="ml-auto d-flex ga-3 ga-md-0">
    <v-btn :class="cssClass" :variant :size :density color="primary" @click="$emit('edit')">
      {{ $t('general.edit') }}
    </v-btn>
    <v-btn :class="cssClass" :variant :size :density color="error" @click="$emit('delete')">
      {{ $t('general.delete') }}
    </v-btn>
  </div>
</template>

<style scoped></style>
