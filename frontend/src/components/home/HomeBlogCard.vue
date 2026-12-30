<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  post: { type: Object, required: true },
})
</script>

<template>
  <div class="col-sm-6 col-lg-4 col-xl-4">
    <div class="single-home-blog">
      <div class="card">
        <RouterLink :to="`/blog/${post.slug}`">
          <img :src="post.cover" class="card-img-top" :alt="post.title" />
        </RouterLink>
        <div class="card-body">
          <RouterLink
            :to="{ path: '/blog', query: { category: post.categories?.[0] } }"
            class="btn_4"
          >
            {{ post.categories?.[0] || 'General' }}
          </RouterLink>
          <RouterLink :to="`/blog/${post.slug}`">
            <h5 class="card-title">{{ post.title }}</h5>
          </RouterLink>
          <p>{{ post.excerpt }}</p>
          <ul>
            <li><span class="ti-comments"></span>{{ post.commentCount }} Comments</li>
            <li><span class="ti-heart"></span>{{ post.likes }} Like</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
