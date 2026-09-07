<script setup lang="ts">
import { computed } from 'vue'
import { mdiAccount } from '@mdi/js'
import ROLE, { RoleUtils } from '@/lib/role.ts'

interface UserRoleChipProps {
  role: ROLE
}

const props = defineProps<UserRoleChipProps>()

const translationKey = computed<string>(() => RoleUtils.getTranslationKey(props.role))
const color = computed<string>(() => RoleUtils.getColor(props.role))
</script>

<template>
  <v-chip :color :prepend-icon="mdiAccount">{{ $t(translationKey) }}</v-chip>
</template>

<style scoped></style>
