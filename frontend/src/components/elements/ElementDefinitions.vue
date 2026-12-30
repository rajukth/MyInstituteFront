<script setup>
import ElementSection from './ElementSection.vue'

defineProps({
  definitions: { type: Array, default: () => [] },
})
</script>

<template>
  <ElementSection title="Definition">
    <div class="row">
      <div v-for="item in definitions" :key="item.title" class="col-md-4">
        <div class="single-defination">
          <h4 class="mb-20">{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </div>
      </div>
    </div>
  </ElementSection>
</template>
