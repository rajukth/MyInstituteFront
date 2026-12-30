<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import NewsletterForm from '../common/NewsletterForm.vue'

const props = defineProps({
  sidebar: { type: Object, default: null },
  activeCategory: { type: String, default: '' },
  activeTag: { type: String, default: '' },
  search: { type: String, default: '' },
})

const router = useRouter()
const searchKeyword = ref(props.search)

watch(
  () => props.search,
  (value) => {
    searchKeyword.value = value
  },
)

function submitSearch() {
  const value = searchKeyword.value.trim()
  router.push({
    path: '/blog',
    query: value ? { search: value } : {},
  })
}
</script>

<template>
  <div v-if="sidebar" class="blog_right_sidebar">
    <aside class="single_sidebar_widget search_widget">
      <form action="#" @submit.prevent="submitSearch">
        <div class="form-group">
          <div class="input-group mb-3">
            <input
              v-model="searchKeyword"
              type="text"
              class="form-control"
              placeholder="Search Keyword"
            />
            <div class="input-group-append">
              <button class="btn" type="submit" aria-label="Search">
                <i class="ti-search"></i>
              </button>
            </div>
          </div>
        </div>
        <button class="button rounded-0 primary-bg text-white w-100 btn_1" type="submit">
          Search
        </button>
      </form>
    </aside>

    <aside class="single_sidebar_widget post_category_widget">
      <h4 class="widget_title">Category</h4>
      <ul class="list cat-list">
        <li v-for="category in sidebar.categories" :key="category.name">
          <RouterLink
            :to="{ path: '/blog', query: { category: category.name } }"
            class="d-flex"
            :class="{ 'text-primary font-weight-bold': activeCategory === category.name }"
          >
            <p>{{ category.name }}</p>
            <p>({{ String(category.count).padStart(2, '0') }})</p>
          </RouterLink>
        </li>
      </ul>
    </aside>

    <aside class="single_sidebar_widget popular_post_widget">
      <h3 class="widget_title">Recent Post</h3>
      <div v-for="post in sidebar.recentPosts" :key="post.id" class="media post_item">
        <img :src="post.image" :alt="post.title" />
        <div class="media-body">
          <RouterLink :to="`/blog/${post.slug}`">
            <h3>{{ post.title }}</h3>
          </RouterLink>
          <p>{{ post.date }}</p>
        </div>
      </div>
    </aside>

    <aside class="single_sidebar_widget tag_cloud_widget">
      <h4 class="widget_title">Tag Clouds</h4>
      <ul class="list">
        <li v-for="tag in sidebar.tags" :key="tag">
          <RouterLink
            :to="{ path: '/blog', query: { tag } }"
            :class="{ 'text-primary font-weight-bold': activeTag === tag }"
          >
            {{ tag }}
          </RouterLink>
        </li>
      </ul>
    </aside>

    <aside class="single_sidebar_widget instagram_feeds">
      <h4 class="widget_title">Instagram Feeds</h4>
      <ul class="instagram_row flex-wrap">
        <li v-for="image in sidebar.instagramImages" :key="image">
          <a href="#" @click.prevent>
            <img class="img-fluid" :src="image" alt="" />
          </a>
        </li>
      </ul>
    </aside>

    <aside class="single_sidebar_widget newsletter_widget">
      <h4 class="widget_title">Newsletter</h4>
      <NewsletterForm variant="sidebar" />
    </aside>
  </div>
</template>

<style scoped>
.blog_right_sidebar .popular_post_widget .post_item img {
  width: 80px;
  height: 80px;
  flex: 0 0 80px;
  object-fit: cover;
}

.blog_right_sidebar .popular_post_widget .post_item .media-body {
  min-width: 0;
}

.blog_right_sidebar .popular_post_widget .post_item .media-body h3 {
  overflow-wrap: anywhere;
}
</style>
