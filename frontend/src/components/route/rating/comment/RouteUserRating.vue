<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useDisplay, useTheme } from 'vuetify'
import type { Rating } from '@/types/api-types'
import KeycloakService from '@/service/KeycloakService.ts'
import { useRouteOverviewStore } from '@/stores/useRouteOverviewStore.ts'
import RouteRatingStars from '@/components/route/rating/RouteRatingStars.vue'
import RouteRatingComment from '@/components/route/rating/comment/RouteRatingComment.vue'

const routeOverviewStore = useRouteOverviewStore()
const { route } = storeToRefs(routeOverviewStore)
const theme = useTheme()
const { mdAndUp, smAndDown } = useDisplay()

const userRating = ref<Rating | null>(null)
const rating = ref<number>(0)
const comment = ref<string>('')
const editMode = ref<boolean>(false)

watch(
  [KeycloakService.user, () => route.value?.ratings],
  () => {
    userRating.value = routeOverviewStore.getUserRating()
    rating.value = userRating.value?.rating ?? 0
    comment.value = userRating.value?.comment ?? ''
  },
  { immediate: true },
)

const updated = computed<boolean>(() => {
  if (!userRating.value) return true
  return (
    userRating.value.rating != rating.value || (userRating.value.comment || '') != comment.value
  )
})

async function onSubmit(): Promise<void> {
  if (userRating.value) await routeOverviewStore.updateRating(rating.value, comment.value)
  else await routeOverviewStore.addRating(rating.value, comment.value)
  editMode.value = false
}

function onCancel(): void {
  rating.value = userRating.value?.rating ?? 0
  comment.value = userRating.value?.comment ?? ''
  editMode.value = false
}

function onEdit(): void {
  editMode.value = true
}

function onDelete(): void {
  routeOverviewStore.deleteRating()
}
</script>

<template>
  <v-sheet class="rating-container pa-4 d-flex flex-column" rounded="md">
    <RouteRatingComment
      v-if="userRating && !editMode"
      :rating="userRating"
      show-buttons
      @edit="onEdit()"
      @delete="onDelete()"
    />
    <template v-else>
      <div class="font-weight-bold text-title-medium">
        {{ $t('routeOverview.rating.rateThisRoute') }}
      </div>
      <RouteRatingStars v-model="rating" class="mt-1" size="32px" selectable show-names />
      <v-textarea
        v-model="comment"
        class="comment my-3"
        :class="`comment-${theme.name.value}`"
        :disabled="rating == 0"
        hide-details
        name="rating-comment"
        :placeholder="$t('routeOverview.rating.commentPlaceholder')"
        no-resize
        maxlength="1000"
      />
      <div class="d-flex flex-column flex-md-row">
        <div class="text-disabled text-body-medium mr-auto">
          {{ $t('routeOverview.rating.commentSubtitle', comment.length) }}
        </div>
        <div class="d-flex ga-2 mt-3 mt-md-0">
          <v-btn
            v-if="userRating"
            class="rating-button"
            :class="{ 'flex-1-1-0': smAndDown }"
            :variant="mdAndUp ? 'text' : 'outlined'"
            @click="onCancel()"
          >
            {{ $t('general.cancel') }}
          </v-btn>
          <v-btn
            class="rating-button"
            :class="{ 'flex-1-1-0': smAndDown }"
            color="primary"
            :disabled="rating == 0 || !updated"
            @click="onSubmit()"
          >
            {{ $t(`routeOverview.rating.${userRating ? 'updateReview' : 'submitReview'}`) }}
          </v-btn>
        </div>
      </div>
    </template>
  </v-sheet>
</template>

<style scoped>
.rating-container {
  border: 1px solid rgba(var(--v-theme-primary), 0.4);
  background-color: rgba(var(--v-theme-primary), 0.08);
}

.comment :deep(.v-field__outline) {
  color: rgb(var(--v-theme-primary));
  --v-field-border-opacity: 0.3;
}

.comment-dark {
  background-color: rgba(0, 0, 0, 0.35);
}

.comment-light {
  background-color: rgba(0, 0, 0, 0.05);
}

.rating-button {
  white-space: normal;
  height: auto;
  padding-block: 6px;
  min-height: 36px;
}

.rating-button :deep(.v-btn__content) {
  white-space: normal;
  text-align: center;
  line-height: 1.2;
}
</style>
