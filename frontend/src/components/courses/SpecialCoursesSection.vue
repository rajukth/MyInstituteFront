<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import CourseCard from './CourseCard.vue'

defineProps({
  eyebrow: { type: String, default: 'popular courses' },
  title: { type: String, default: 'Special Courses' },
  courses: { type: Array, default: () => [] },
})
</script>

<template>
  <section class="special_cource padding_top">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-5">
          <SectionTitle :eyebrow="eyebrow" :title="title" />
        </div>
      </div>
      <div class="row">
        <CourseCard v-for="course in courses" :key="course.id" :course="course" />
      </div>
    </div>
  </section>
</template>
