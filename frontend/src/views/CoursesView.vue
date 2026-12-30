<script setup>
import { computed, onMounted } from 'vue'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import SpecialCoursesSection from '../components/courses/SpecialCoursesSection.vue'
import TestimonialSection from '../components/home/TestimonialSection.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import { useCoursesStore } from '../stores/courses'
import { useContentStore } from '../stores/content'

const coursesStore = useCoursesStore()
const contentStore = useContentStore()

const loading = computed(() => coursesStore.loading || contentStore.loading)
const error = computed(() => coursesStore.error || contentStore.error)
const ready = computed(() => coursesStore.loaded && contentStore.loaded)

async function load() {
  try {
    await Promise.all([coursesStore.fetchCourses(), contentStore.fetchContent()])
  } catch {
    // errors exposed via stores
  }
}

onMounted(load)
</script>

<template>
  <PageBreadcrumb title="Our Courses" current="Courses" />
  <LoadingState v-if="loading && !ready" text="Loading courses..." />
  <ErrorState v-else-if="error && !ready" :message="error" @retry="load" />
  <template v-else-if="ready">
    <SpecialCoursesSection :courses="coursesStore.list" />
    <TestimonialSection :items="contentStore.testimonials" padded />
  </template>
</template>
