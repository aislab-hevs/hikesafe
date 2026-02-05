<script setup lang="ts">
import { ref, watch } from 'vue'
import dayjs, { type Dayjs } from 'dayjs'
import { mdiCalendar } from '@mdi/js'

interface DatePickerProps {
  name?: string
  variant?:
    | 'outlined'
    | 'filled'
    | 'plain'
    | 'solo'
    | 'solo-filled'
    | 'solo-inverted'
    | 'underlined'
    | undefined
  density?: 'default' | 'comfortable' | 'compact'
  label?: string
  hideDetails?: boolean | 'auto'
}

withDefaults(defineProps<DatePickerProps>(), {
  variant: 'outlined',
  density: 'comfortable',
  label: 'Date',
  hideDetails: 'auto',
})

const format = 'DD/MM/YYYY'
const date = defineModel<Dayjs>({ default: () => dayjs() })
const visibleDate = ref<string>(date.value.format(format))
const open = ref<boolean>(false)

// Once the date changes, change the string shown in the text field
watch(date, () => {
  const formattedDate = date.value.format(format)
  if (formattedDate !== visibleDate.value) visibleDate.value = formattedDate
})

// Open the date picker on any kind of click event
function handleClick(): void {
  if (!open.value) open.value = true
}
</script>

<template>
  <div class="date-picker">
    <v-text-field
      v-model="visibleDate"
      :variant
      :density
      :label
      :name="name || label"
      :placeholder="format"
      :hideDetails
      readonly
      @click="handleClick"
    >
      <template #append-inner>
        <v-menu v-model="open">
          <template #activator="{ props }">
            <v-icon-btn v-bind="props" :icon="mdiCalendar" />
          </template>
          <!-- Stop the event propagation, so that the popup does not close on a click -->
          <v-date-picker v-model="date" @click.stop />
        </v-menu>
      </template>
    </v-text-field>
  </div>
</template>

<style scoped>
.date-picker {
  width: auto;
}
</style>
