<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import BlogPostContent from '../components/blog/BlogPostContent.vue'
import PostNavigation from '../components/blog/PostNavigation.vue'
import CommentItem from '../components/blog/CommentItem.vue'
import CommentForm from '../components/blog/CommentForm.vue'
import BlogSidebar from '../components/blog/BlogSidebar.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import NotFoundState from '../components/common/NotFoundState.vue'
import { useBlogsStore } from '../stores/blogs'
import { formatPageTitle } from '../config/institute.js'

const route = useRoute()
const blogsStore = useBlogsStore()
const notFound = ref(false)

const post = computed(() => blogsStore.current)

const currentIndex = computed(() =>
  blogsStore.list.findIndex((item) => item.slug === route.params.slug),
)
const previous = computed(() =>
  currentIndex.value > 0 ? blogsStore.list[currentIndex.value - 1] : null,
)
const next = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < blogsStore.list.length - 1
    ? blogsStore.list[currentIndex.value + 1]
    : null,
)

async function load() {
  const slug = route.params.slug
  const isCurrentRoute = () =>
    route.name === 'blog-details' && route.params.slug === slug
  notFound.value = false
  blogsStore.fetchSidebar().catch(() => {})
  blogsStore.fetchBlogs({ page: 1, pageSize: 100 }).catch(() => {})
  try {
    const post = await blogsStore.fetchBlog(slug)
    if (!isCurrentRoute()) return
    document.title = formatPageTitle(post.title)
  } catch (error) {
    if (!isCurrentRoute()) return
    if (error?.status === 404) {
      notFound.value = true
      document.title = formatPageTitle('Blog Post Not Found')
    }
  }
}

watch(() => route.params.slug, load, { immediate: true })
</script>

<template>
  <PageBreadcrumb title="Blog Single" current="Blog Single" separator="-" />

  <LoadingState v-if="blogsStore.currentLoading && !post" text="Loading post..." />
  <NotFoundState
    v-else-if="notFound"
    title="Blog post not found"
    message="The blog post you are looking for does not exist or may have been moved."
    to="/blog"
    link-label="Back to Blog"
  />
  <ErrorState
    v-else-if="blogsStore.error && !post"
    :message="blogsStore.error"
    @retry="load"
  />

  <section v-else-if="post" class="blog_area single-post-area section_padding">
    <div class="container">
      <div class="row">
        <div class="col-lg-8 posts-list">
          <BlogPostContent :post="post" />
          <PostNavigation :previous="previous" :next="next" />

          <div class="blog-author">
            <div class="media align-items-center">
              <img :src="post.author.avatar" :alt="post.author.name" />
              <div class="media-body">
                <a href="#" @click.prevent>
                  <h4>{{ post.author.name }}</h4>
                </a>
                <p>
                  Second divided from form fish beast made. Every of seas all gathered use
                  saying you're, he our dominion twon Second divided from
                </p>
              </div>
            </div>
          </div>

          <div id="comments" class="comments-area">
            <h4>{{ String(post.comments.length).padStart(2, '0') }} Comments</h4>
            <CommentItem
              v-for="comment in post.comments"
              :key="comment.id"
              :comment="comment"
            />
            <p v-if="!post.comments.length" class="mb-4">No comments yet.</p>
          </div>

          <div class="comment-form">
            <h4>Leave a Reply</h4>
            <CommentForm :slug="post.slug" />
          </div>
        </div>

        <div class="col-lg-4">
          <BlogSidebar :sidebar="blogsStore.sidebar" />
        </div>
      </div>
    </div>
  </section>
</template>
