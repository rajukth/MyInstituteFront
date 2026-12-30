<script setup>
import ElementSection from './ElementSection.vue'

defineProps({
  quotes: { type: Array, default: () => [] },
})
</script>

<template>
  <ElementSection title="Block Quotes">
    <div class="row">
      <div v-for="(quote, index) in quotes" :key="index" class="col-lg-12">
        <blockquote class="generic-blockquote">{{ quote }}</blockquote>
      </div>
    </div>
  </ElementSection>
</template>
