<script setup>
import { computed, onMounted } from 'vue'
import { useContentStore } from '../stores/content'
import { useCoursesStore } from '../stores/courses'
import { useBlogsStore } from '../stores/blogs'
import HeroBanner from '../components/home/HeroBanner.vue'
import FeatureSection from '../components/home/FeatureSection.vue'
import LearningSplitSection from '../components/home/LearningSplitSection.vue'
import MemberCounter from '../components/home/MemberCounter.vue'
import SpecialCoursesSection from '../components/courses/SpecialCoursesSection.vue'
import TestimonialSection from '../components/home/TestimonialSection.vue'
import HomeBlogSection from '../components/home/HomeBlogSection.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'

const contentStore = useContentStore()
const coursesStore = useCoursesStore()
const blogsStore = useBlogsStore()

const loading = computed(
  () => contentStore.loading || coursesStore.loading || blogsStore.loading,
)
const error = computed(
  () => contentStore.error || coursesStore.error || blogsStore.error,
)
const ready = computed(
  () => contentStore.loaded && coursesStore.loaded && blogsStore.loaded,
)

async function load() {
  try {
    await Promise.all([
      contentStore.fetchContent(),
      coursesStore.fetchCourses(),
      blogsStore.fetchBlogs({ page: 1, pageSize: 3 }),
    ])
  } catch {
    // errors are exposed through stores
  }
}

onMounted(load)
</script>

<template>
  <LoadingState v-if="loading && !ready" text="Loading home..." />
  <ErrorState v-else-if="error && !ready" :message="error" @retry="load" />
  <template v-else-if="ready">
    <HeroBanner />
    <FeatureSection
      :section="contentStore.features.section"
      :items="contentStore.features.items"
    />
    <LearningSplitSection :section="contentStore.learningSections.home" />
    <MemberCounter :stats="contentStore.stats" />
    <SpecialCoursesSection :courses="coursesStore.list.slice(0, 3)" />
    <LearningSplitSection :section="contentStore.learningSections.advance" />
    <TestimonialSection :items="contentStore.testimonials" />
    <HomeBlogSection :posts="blogsStore.list.slice(0, 3)" />
  </template>
</template>
