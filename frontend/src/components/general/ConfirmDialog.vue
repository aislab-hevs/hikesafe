<script setup lang="ts">
import useConfirm, {
  dialogContentKey,
  dialogOpen,
  dialogTitleKey,
  onDialogAccepted,
} from '@/composables/useConfirm.ts'

const { closeDialog } = useConfirm()

function onAccepted(): void {
  if (onDialogAccepted.value) onDialogAccepted.value()
  closeDialog()
}
</script>

<template>
  <v-dialog v-model="dialogOpen" max-width="500">
    <v-card>
      <template #title v-if="dialogTitleKey">
        <div>{{ $t(dialogTitleKey) }}</div>
      </template>
      <template #text v-if="dialogContentKey">{{ $t(dialogContentKey) }}</template>
      <template #actions v-if="onDialogAccepted">
        <v-btn variant="outlined" color="error" @click="closeDialog()">
          {{ $t('general.cancel') }}
        </v-btn>
        <v-btn text="Close Dialog" variant="outlined" color="primary" @click="onAccepted()">
          {{ $t('general.confirm') }}
        </v-btn>
      </template>
    </v-card>
  </v-dialog>
</template>

<style scoped></style>
