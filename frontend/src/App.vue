<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import LoadingState from './components/common/LoadingState.vue'
import ErrorState from './components/common/ErrorState.vue'
import { useSiteStore } from './stores/site'

const siteStore = useSiteStore()

function loadSite() {
  siteStore.fetchSite().catch(() => {})
}

onMounted(loadSite)
</script>

<template>
  <LoadingState v-if="siteStore.loading && !siteStore.settings" text="Loading site..." />
  <ErrorState
    v-else-if="siteStore.error && !siteStore.settings"
    :message="siteStore.error"
    @retry="loadSite"
  />
  <template v-else>
    <AppHeader />
    <main>
      <RouterView />
    </main>
    <AppFooter />
  </template>
</template>
