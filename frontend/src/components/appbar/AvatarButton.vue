<script setup>
const items = [
  {
    title: 'Login',
    click: () => {},
  },
]
</script>

<template>
  <v-hover>
    <template #default="{ isHovering, props }">
      <v-avatar
        id="avatar"
        v-bind="props"
        :class="isHovering ? `bg-secondary-darken-1` : 'bg-secondary'"
        text="test"
        icon="person"
      />
    </template>
  </v-hover>
  <v-menu activator="#avatar">
    <v-list>
      <v-list-item v-for="(item, index) in items" :key="index" :value="index" @click="item.click">
        <v-list-item-title>{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<style scoped>
#avatar {
  margin-right: 1rem;
}
</style>
