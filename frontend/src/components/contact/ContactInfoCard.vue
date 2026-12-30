<script setup>
defineProps({
  item: { type: Object, required: true },
})
</script>

<template>
  <div class="media contact-info">
    <span class="contact-info__icon"><i :class="item.icon"></i></span>
    <div class="media-body">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </div>
  </div>
</template>
