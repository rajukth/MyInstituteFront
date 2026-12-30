<script setup>
import CourseOutlineList from './CourseOutlineList.vue'

defineProps({
  course: { type: Object, required: true },
})
</script>

<template>
  <div class="col-lg-8 course_details_left">
    <div class="main_image">
      <img class="img-fluid" :src="course.detailImage || course.image" :alt="course.title" />
    </div>
    <div class="content_wrapper">
      <h4 class="title_top">Objectives</h4>
      <div class="content">
        <p>{{ course.objectives }}</p>
      </div>

      <h4 class="title">Eligibility</h4>
      <div class="content">
        <p>{{ course.eligibility }}</p>
      </div>

      <h4 class="title">Course Outline</h4>
      <div class="content">
        <CourseOutlineList :outline="course.outline" />
      </div>
    </div>
  </div>
</template>
