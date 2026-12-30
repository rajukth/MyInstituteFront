<script setup>
import { RouterLink } from 'vue-router'
import RatingStars from '../common/RatingStars.vue'

defineProps({
  course: { type: Object, required: true },
  columnClass: { type: String, default: 'col-sm-6 col-lg-4' },
})
</script>

<template>
  <div :class="columnClass">
    <div class="single_special_cource">
      <img :src="course.image" class="special_img" :alt="course.title" />
      <div class="special_cource_text">
        <RouterLink :to="`/courses/${course.slug}`" class="btn_4">
          {{ course.category }}
        </RouterLink>
        <h4>${{ Number(course.price).toFixed(2) }}</h4>
        <RouterLink :to="`/courses/${course.slug}`">
          <h3>{{ course.title }}</h3>
        </RouterLink>
        <p>{{ course.description }}</p>
        <div class="author_info">
          <div class="author_img">
            <img :src="course.instructor.avatar" :alt="course.instructor.name" />
            <div class="author_info_text">
              <p>Conduct by:</p>
              <h5>
                <RouterLink :to="`/courses/${course.slug}`">
                  {{ course.instructor.name }}
                </RouterLink>
              </h5>
            </div>
          </div>
          <RatingStars :rating="course.rating" show-value />
        </div>
      </div>
    </div>
  </div>
</template>
