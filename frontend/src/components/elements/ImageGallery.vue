<script setup>
import { ref } from 'vue'
import ElementSection from './ElementSection.vue'
import { useMagnificPopup } from '../../composables/useMagnificPopup'

defineProps({
  images: { type: Array, default: () => [] },
})

const galleryRef = ref(null)
useMagnificPopup(galleryRef, () => ({ type: 'image', gallery: { enabled: true } }), '.img-pop-up')
</script>

<template>
  <ElementSection title="Image Gallery">
    <div ref="galleryRef" class="row gallery-item">
      <div v-for="item in images" :key="item.image" :class="item.columnClass">
        <a :href="item.image" class="img-pop-up">
          <div
            class="single-gallery-image"
            :style="{ background: `url(${item.image})` }"
          ></div>
        </a>
      </div>
    </div>
  </ElementSection>
</template>
