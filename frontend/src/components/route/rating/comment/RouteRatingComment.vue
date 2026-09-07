<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDisplay } from 'vuetify'
import dayjs from 'dayjs'
import { mdiAccount } from '@mdi/js'
import type { Rating } from '@/types/api-types'
import useColorHash from '@/composables/useColorHash.ts'
import RouteRatingCommentButtons from '@/components/route/rating/comment/RouteRatingCommentButtons.vue'
import RouteRatingStars from '@/components/route/rating/RouteRatingStars.vue'

interface RouteRatingCommentProps {
  rating: Rating
  showButtons?: boolean
}

export interface RouteRatingCommentEmits {
  edit: []
  delete: []
}

const props = withDefaults(defineProps<RouteRatingCommentProps>(), { showButtons: false })
const { locale } = useI18n()
const { mdAndUp } = useDisplay()

defineEmits<RouteRatingCommentEmits>()

const nameLetters = computed<string | null>(() => {
  const [firstName, lastName] = props.rating.user.split(' ')
  if (!firstName || !lastName) return null
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
})

const formattedDate = computed<string>(() =>
  dayjs(props.rating.date).locale(locale.value).format('ll'),
)

const { color } = useColorHash(() => nameLetters.value)
</script>

<template>
  <div>
    <div class="d-flex align-center align-md-stretch ga-3">
      <v-avatar v-bind="nameLetters ? { text: nameLetters } : { icon: mdiAccount }" :color />
      <div class="d-flex flex-column justify-center flex-grow-1">
        <div class="d-flex flex-column flex-md-row align-start ga-0 ga-md-3">
          <div class="font-weight-bold">{{ rating.user }}</div>
          <div class="d-flex ga-3">
            <RouteRatingStars :model-value="rating.rating" />
            <div class="text-disabled text-body-medium">{{ formattedDate }}</div>
          </div>
          <RouteRatingCommentButtons
            v-if="showButtons && mdAndUp"
            @edit="$emit('edit')"
            @delete="$emit('delete')"
          />
        </div>
        <div v-if="rating.comment && mdAndUp">{{ rating.comment }}</div>
      </div>
    </div>
    <div v-if="rating.comment && !mdAndUp" class="mt-2">{{ rating.comment }}</div>
    <RouteRatingCommentButtons
      v-if="showButtons && !mdAndUp"
      class="mt-2"
      @edit="$emit('edit')"
      @delete="$emit('delete')"
    />
  </div>
</template>

<style scoped></style>
