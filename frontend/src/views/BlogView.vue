<script setup>
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import BlogCard from '../components/blog/BlogCard.vue'
import BlogPagination from '../components/blog/BlogPagination.vue'
import BlogSidebar from '../components/blog/BlogSidebar.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import { useBlogsStore } from '../stores/blogs'

const route = useRoute()
const router = useRouter()
const blogsStore = useBlogsStore()

function queryString(value) {
  if (Array.isArray(value)) return value[0] || ''
  return value || ''
}

async function load() {
  try {
    await Promise.all([
      blogsStore.fetchBlogs({
        category: queryString(route.query.category),
        tag: queryString(route.query.tag),
        search: queryString(route.query.search),
        page: Number(queryString(route.query.page)) || 1,
        pageSize: 5,
      }),
      blogsStore.fetchSidebar(),
    ])
  } catch {
    // errors exposed via store
  }
}

function changePage(page) {
  const query = { ...route.query }
  if (page > 1) query.page = String(page)
  else delete query.page
  router.push({ path: '/blog', query })
}

watch(
  () =>
    [
      queryString(route.query.category),
      queryString(route.query.tag),
      queryString(route.query.search),
      queryString(route.query.page),
    ].join('|'),
  load,
  { immediate: true },
)
</script>

<template>
  <PageBreadcrumb title="Our Blog" current="Blog" />
  <section class="blog_area section_padding">
    <div class="container">
      <div class="row">
        <div class="col-lg-8 mb-5 mb-lg-0">
          <LoadingState v-if="blogsStore.loading && !blogsStore.loaded" text="Loading posts..." />
          <ErrorState
            v-else-if="blogsStore.error && !blogsStore.loaded"
            :message="blogsStore.error"
            @retry="load"
          />
          <div v-else class="blog_left_sidebar">
            <BlogCard v-for="post in blogsStore.list" :key="post.id" :post="post" />
            <p v-if="!blogsStore.list.length" class="text-center py-4">
              No blog posts found.
            </p>
            <BlogPagination
              :page="blogsStore.meta.page"
              :total-pages="blogsStore.meta.totalPages"
              @change="changePage"
            />
          </div>
        </div>
        <div class="col-lg-4">
          <BlogSidebar
            :sidebar="blogsStore.sidebar"
            :active-category="queryString(route.query.category)"
            :active-tag="queryString(route.query.tag)"
            :search="queryString(route.query.search)"
          />
        </div>
      </div>
    </div>
  </section>
</template>
