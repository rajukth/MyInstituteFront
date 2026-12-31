<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  section: { type: Object, default: () => ({}) },
  items: { type: Array, default: () => [] },
  padded: { type: Boolean, default: false },
})
</script>

<template>
  <section class="feature_part" :class="{ single_feature_padding: padded }">
    <div class="container">
      <div class="row">
        <div class="col-sm-6 col-xl-3 align-self-center">
          <div class="single_feature_text">
            <h2>{{ section.title || 'Why Choose Us' }}</h2>
            <p>{{ section.text }}</p>
            <RouterLink :to="section.ctaTo || '/about'" class="btn_1">
              {{ section.ctaLabel || 'Read More' }}
            </RouterLink>
          </div>
        </div>

        <div
          v-for="(feature, index) in items"
          :key="feature.title"
          class="col-sm-6 col-xl-3"
        >
          <div class="single_feature">
            <div
              class="single_feature_part"
              :class="{ single_feature_part_2: index === items.length - 1 }"
            >
              <span v-if="index === items.length - 1" class="single_service_icon style_icon">
                <i :class="feature.icon"></i>
              </span>
              <span v-else class="single_feature_icon">
                <i :class="feature.icon"></i>
              </span>
              <h4>{{ feature.title }}</h4>
              <p>{{ feature.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (min-width: 1200px) {
  .single_feature_text h2 {
    font-size: 34px;
  }
}
</style>
