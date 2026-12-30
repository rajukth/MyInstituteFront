<script setup>
import { computed, onMounted } from 'vue'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import ElementSampleText from '../components/elements/ElementSampleText.vue'
import ElementButtons from '../components/elements/ElementButtons.vue'
import ElementAlign from '../components/elements/ElementAlign.vue'
import ElementDefinitions from '../components/elements/ElementDefinitions.vue'
import ElementBlockquote from '../components/elements/ElementBlockquote.vue'
import ElementTable from '../components/elements/ElementTable.vue'
import ImageGallery from '../components/elements/ImageGallery.vue'
import ElementTypography from '../components/elements/ElementTypography.vue'
import ElementFormControls from '../components/elements/ElementFormControls.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import { useContentStore } from '../stores/content'

const contentStore = useContentStore()
const elements = computed(() => contentStore.elements)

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
  <PageBreadcrumb title="Elements" current="Elements" />
  <LoadingState v-if="contentStore.loading && !elements" text="Loading elements..." />
  <ErrorState
    v-else-if="contentStore.error && !elements"
    :message="contentStore.error"
    @retry="load"
  />
  <template v-else-if="elements">
    <ElementSampleText />
    <ElementButtons />
    <div class="whole-wrap">
      <div class="container box_1170">
        <ElementAlign :paragraphs="elements.paragraphs" />
        <ElementDefinitions :definitions="elements.definitions" />
        <ElementBlockquote :quotes="elements.blockquotes" />
        <ElementTable :rows="elements.progressTable" />
        <ImageGallery :images="elements.gallery" />
        <ElementTypography
          :headings="elements.typographyHeadings"
          :unordered-list="elements.unorderedList"
          :ordered-list="elements.orderedList"
        />
        <ElementFormControls
          :city-options="elements.cityOptions"
          :country-options="elements.countryOptions"
          :language-options="elements.languageOptions"
          :switches="elements.switches"
          :checkboxes="elements.checkboxes"
          :radios="elements.radios"
        />
      </div>
    </div>
  </template>
</template>
