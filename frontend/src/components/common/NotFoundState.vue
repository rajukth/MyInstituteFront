<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: { type: String, default: 'Not found' },
  message: { type: String, default: 'The requested page does not exist.' },
  to: { type: String, default: '/' },
  linkLabel: { type: String, default: 'Back to Home' },
})
</script>

<template>
  <section class="section_padding">
    <div class="container text-center">
      <h2>{{ title }}</h2>
      <p>{{ message }}</p>
      <RouterLink class="btn_1" :to="to">{{ linkLabel }}</RouterLink>
    </div>
  </section>
</template>
