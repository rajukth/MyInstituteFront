<script setup>
defineProps({
  message: { type: String, default: 'Something went wrong.' },
})
defineEmits(['retry'])
</script>

<template>
  <div class="container py-5 text-center">
    <p class="mb-3">{{ message }}</p>
    <button type="button" class="btn_1" @click="$emit('retry')">Retry</button>
  </div>
</template>
