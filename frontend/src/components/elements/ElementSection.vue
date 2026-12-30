<script setup>
defineProps({
  title: { type: String, default: '' },
  extraClass: { type: String, default: '' },
})
</script>

<template>
  <div class="section-top-border" :class="extraClass">
    <h3 v-if="title" class="mb-30">{{ title }}</h3>
    <slot />
  </div>
</template>
