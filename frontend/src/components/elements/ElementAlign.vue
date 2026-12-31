<script setup>
import ElementSection from './ElementSection.vue'
import { assetUrl } from '../../utils/assets.js'

defineProps({
  paragraphs: { type: Array, default: () => [] },
})
</script>

<template>
  <ElementSection title="Left Aligned">
    <div class="row">
      <div class="col-md-3">
        <img :src="assetUrl('img/elements/d.jpg')" alt="" class="img-fluid" />
      </div>
      <div class="col-md-9 mt-sm-20">
        <p>{{ paragraphs[0] }}</p>
      </div>
    </div>
  </ElementSection>

  <ElementSection title="Right Aligned" extra-class="text-right">
    <div class="row">
      <div class="col-md-9">
        <p class="text-right">{{ paragraphs[1] }}</p>
        <p class="text-right">
          Before we discuss all of the things that could be affecting your PC's
          performance, let's talk a little about what symptoms
        </p>
      </div>
      <div class="col-md-3">
        <img :src="assetUrl('img/elements/d.jpg')" alt="" class="img-fluid" />
      </div>
    </div>
  </ElementSection>
</template>
