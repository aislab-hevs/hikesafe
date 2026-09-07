<script setup lang="ts">
import { ref, watch } from 'vue'
import type { User } from '@/types/api-types'
import ROLE, { RoleUtils } from '@/lib/role.ts'
import { useUserStore } from '@/stores/useUserStore.ts'

interface RoleSelectorDialogProps {
  user: User | null
}

const model = defineModel<boolean>({ default: false })
const props = defineProps<RoleSelectorDialogProps>()
const userStore = useUserStore()
const selectedRole = ref<ROLE>(ROLE.USER)

watch(
  () => props.user?.role,
  () => {
    if (!props.user) return
    selectedRole.value = props.user.role
  },
)

async function onAccepted() {
  if (!props.user) return
  await userStore.assignRole(props.user, selectedRole.value)
  closeDialog()
}

function closeDialog() {
  model.value = false
}
</script>

<template>
  <v-dialog v-model="model" max-width="500">
    <v-card v-if="props.user">
      <template #title>
        <div>{{ userStore.getFormattedUserById(props.user.id) }}</div>
      </template>
      <template #text>
        <v-select v-model="selectedRole" :items="Object.values(ROLE)" hide-details>
          <template #item="{ props, item }">
            <v-list-item v-bind="props">
              <template #title>
                <div class="d-flex align-center ga-3">
                  <div class="circle" :class="`bg-${RoleUtils.getColor(item)}`"></div>
                  <div>{{ $t(RoleUtils.getTranslationKey(item)) }}</div>
                </div>
              </template>
            </v-list-item>
          </template>

          <template #selection="{ item }">
            <div class="d-flex align-center ga-3">
              <div class="circle" :class="`bg-${RoleUtils.getColor(item)}`"></div>
              <div>{{ $t(RoleUtils.getTranslationKey(item)) }}</div>
            </div>
          </template>
        </v-select>
      </template>
      <template #actions>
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

<style scoped>
.circle {
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
}
</style>
