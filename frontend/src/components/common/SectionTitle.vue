<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  centered: { type: Boolean, default: true },
})
</script>

<template>
  <div class="section_tittle" :class="{ 'text-center': centered }">
    <p v-if="eyebrow">{{ eyebrow }}</p>
    <h2>{{ title }}</h2>
  </div>
</template>
