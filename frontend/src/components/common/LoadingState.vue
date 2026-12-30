<script setup>
defineProps({
  text: { type: String, default: 'Loading...' },
})
</script>

<template>
  <div class="container py-5 text-center">
    <p class="mb-0">{{ text }}</p>
  </div>
</template>
