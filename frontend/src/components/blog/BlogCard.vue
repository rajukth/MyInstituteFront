<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  post: { type: Object, required: true },
})
</script>

<template>
  <article class="blog_item">
    <div class="blog_item_img">
      <RouterLink :to="`/blog/${post.slug}`">
        <img class="card-img rounded-0" :src="post.cover" :alt="post.title" />
      </RouterLink>
      <a href="#" class="blog_item_date" @click.prevent>
        <h3>{{ post.dateBadge.day }}</h3>
        <p>{{ post.dateBadge.month }}</p>
      </a>
    </div>
    <div class="blog_details">
      <RouterLink class="d-inline-block" :to="`/blog/${post.slug}`">
        <h2>{{ post.title }}</h2>
      </RouterLink>
      <p>{{ post.excerpt }}</p>
      <ul class="blog-info-link">
        <li>
          <RouterLink
            :to="{ path: '/blog', query: { category: post.categories?.[0] } }"
          >
            <i class="far fa-user"></i> {{ post.categories?.join(', ') }}
          </RouterLink>
        </li>
        <li>
          <RouterLink :to="`/blog/${post.slug}#comments`">
            <i class="far fa-comments"></i>
            {{ String(post.commentCount).padStart(2, '0') }} Comments
          </RouterLink>
        </li>
      </ul>
    </div>
  </article>
</template>
