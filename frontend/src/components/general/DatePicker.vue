<script setup>
import { mdiCalendar } from '@mdi/js'
import { ref, watch } from 'vue'
import dayjs from 'dayjs'

defineProps({
  variant: { type: String, default: 'outlined' },
  density: { type: String, default: 'comfortable' },
  label: { type: String, default: 'Date' },
  name: { type: String },
  hideDetails: { type: String, default: 'auto' },
})

const format = 'DD/MM/YYYY'
const date = defineModel({ default: dayjs() })
const visibleDate = ref(date.value.format(format))
const open = ref(false)

// Once the date changes, change the string shown in the text field
watch(date, () => {
  const formattedDate = date.value.format(format)
  if (formattedDate !== visibleDate.value) visibleDate.value = formattedDate
})

// Open the date picker on any kind of click event
function handleClick() {
  if (!open.value) open.value = true
}
</script>

<template>
  <div class="date-picker">
    <v-text-field
      :variant
      :density
      :label
      :name="name || label"
      :placeholder="format"
      :hideDetails
      v-model="visibleDate"
      readonly
      @click="handleClick"
    >
      <template #append-inner>
        <v-menu v-model="open">
          <template #activator="{ props }">
            <v-icon-btn v-bind="props" :icon="mdiCalendar" />
          </template>
          <!-- Stop the event propagation, so that the popup does not close on a click -->
          <v-date-picker @click="(event) => event.stopPropagation()" v-model="date" />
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
