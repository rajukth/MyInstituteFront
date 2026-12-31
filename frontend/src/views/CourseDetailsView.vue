<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import CourseContent from '../components/courses/CourseContent.vue'
import CourseSidebar from '../components/courses/CourseSidebar.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import NotFoundState from '../components/common/NotFoundState.vue'
import { useCoursesStore } from '../stores/courses'
import { formatPageTitle } from '../config/institute.js'

const route = useRoute()
const coursesStore = useCoursesStore()
const notFound = ref(false)

async function load() {
  const slug = route.params.slug
  const isCurrentRoute = () =>
    route.name === 'course-details' && route.params.slug === slug
  notFound.value = false
  try {
    const course = await coursesStore.fetchCourse(slug)
    if (!isCurrentRoute()) return
    document.title = formatPageTitle(course.title)
  } catch (error) {
    if (!isCurrentRoute()) return
    if (error?.status === 404) {
      notFound.value = true
      document.title = formatPageTitle('Course Not Found')
    }
  }
}

watch(() => route.params.slug, load, { immediate: true })
</script>

<template>
  <PageBreadcrumb title="Course Details" current="Course Details" />
  <LoadingState v-if="coursesStore.loading" text="Loading course..." />
  <NotFoundState
    v-else-if="notFound"
    title="Course not found"
    message="The course you are looking for does not exist or may have been moved."
    to="/courses"
    link-label="Browse Courses"
  />
  <ErrorState
    v-else-if="coursesStore.error"
    :message="coursesStore.error"
    @retry="load"
  />
  <section v-else-if="coursesStore.current" class="course_details_area section_padding">
    <div class="container">
      <div class="row">
        <CourseContent :course="coursesStore.current" />
        <CourseSidebar :course="coursesStore.current" />
      </div>
    </div>
  </section>
</template>
