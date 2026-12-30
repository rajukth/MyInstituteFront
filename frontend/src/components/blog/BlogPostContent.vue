<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  post: { type: Object, required: true },
})
</script>

<template>
  <div class="single-post">
    <div class="feature-img">
      <img class="img-fluid" :src="post.cover" :alt="post.title" />
    </div>
    <div class="blog_details">
      <h2>{{ post.title }}</h2>
      <ul class="blog-info-link mt-3 mb-4">
        <li>
          <RouterLink
            :to="{ path: '/blog', query: { category: post.categories?.[0] } }"
          >
            <i class="far fa-user"></i> {{ post.categories?.join(', ') }}
          </RouterLink>
        </li>
        <li>
          <a href="#comments">
            <i class="far fa-comments"></i>
            {{ String(post.commentCount).padStart(2, '0') }} Comments
          </a>
        </li>
      </ul>

      <p class="excert">{{ post.excerpt }}</p>

      <template v-for="(paragraph, index) in post.content" :key="index">
        <div v-if="post.quote && index === 1" class="quote-wrapper">
          <div class="quotes">{{ post.quote }}</div>
        </div>
        <p>{{ paragraph }}</p>
      </template>
    </div>
  </div>
</template>
