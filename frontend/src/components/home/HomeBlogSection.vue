<script setup>
import SectionTitle from '../common/SectionTitle.vue'
import HomeBlogCard from './HomeBlogCard.vue'

defineProps({
  posts: { type: Array, default: () => [] },
})
</script>

<template>
  <section class="blog_part section_padding">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-5">
          <SectionTitle eyebrow="Our Blog" title="Latest Articles" />
        </div>
      </div>
      <div class="row">
        <HomeBlogCard v-for="post in posts" :key="post.id" :post="post" />
      </div>
    </div>
  </section>
</template>
