<script setup>
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import NotFoundState from '../components/common/NotFoundState.vue'
</script>

<template>
  <PageBreadcrumb title="Page Not Found" current="404" />
  <NotFoundState
    title="404 - Page not found"
    message="The page you are looking for does not exist."
  />
</template>
