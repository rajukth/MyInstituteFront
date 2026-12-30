<script setup>
defineProps({
  socials: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="social_icon">
    <a
      v-for="social in socials"
      :key="social.label || social.icon"
      :href="social.href || '#'"
      :aria-label="social.label"
    >
      <i :class="social.icon"></i>
    </a>
  </div>
</template>
