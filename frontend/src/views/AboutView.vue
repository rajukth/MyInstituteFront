<script setup>
import { computed, onMounted } from 'vue'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import FeatureSection from '../components/home/FeatureSection.vue'
import LearningSplitSection from '../components/home/LearningSplitSection.vue'
import MemberCounter from '../components/home/MemberCounter.vue'
import TestimonialSection from '../components/home/TestimonialSection.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import { useContentStore } from '../stores/content'

const contentStore = useContentStore()

const ready = computed(() => contentStore.loaded)

async function load() {
  try {
    await contentStore.fetchContent()
  } catch {
    // error exposed via store
  }
}

onMounted(load)
</script>

<template>
  <PageBreadcrumb title="About Us" current="About Us" />
  <LoadingState v-if="contentStore.loading && !ready" text="Loading about..." />
  <ErrorState
    v-else-if="contentStore.error && !ready"
    :message="contentStore.error"
    @retry="load"
  />
  <template v-else-if="ready">
    <FeatureSection
      :section="contentStore.features.section"
      :items="contentStore.features.items"
      padded
    />
    <LearningSplitSection :section="contentStore.learningSections.about" />
    <MemberCounter :stats="contentStore.stats" />
    <TestimonialSection :items="contentStore.testimonials" padded />
  </template>
</template>
