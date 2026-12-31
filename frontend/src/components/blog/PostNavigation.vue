<script setup>
import { RouterLink } from 'vue-router'
import { assetUrl } from '../../utils/assets.js'

defineProps({
  previous: { type: Object, default: null },
  next: { type: Object, default: null },
})
</script>

<template>
  <div class="navigation-area">
    <div class="row">
      <div
        class="col-lg-6 col-md-6 col-12 nav-left flex-row d-flex justify-content-start align-items-center"
      >
        <div class="thumb">
          <RouterLink v-if="previous" :to="`/blog/${previous.slug}`">
            <img class="img-fluid" :src="assetUrl('img/post/preview.png')" alt="" />
          </RouterLink>
        </div>
        <div class="arrow">
          <RouterLink v-if="previous" :to="`/blog/${previous.slug}`">
            <span class="lnr text-white ti-arrow-left"></span>
          </RouterLink>
        </div>
        <div class="detials">
          <p>Prev Post</p>
          <RouterLink v-if="previous" :to="`/blog/${previous.slug}`">
            <h4>{{ previous.title }}</h4>
          </RouterLink>
          <p v-else class="mb-0">No previous post</p>
        </div>
      </div>

      <div
        class="col-lg-6 col-md-6 col-12 nav-right flex-row d-flex justify-content-end align-items-center"
      >
        <div class="detials">
          <p>Next Post</p>
          <RouterLink v-if="next" :to="`/blog/${next.slug}`">
            <h4>{{ next.title }}</h4>
          </RouterLink>
          <p v-else class="mb-0">No next post</p>
        </div>
        <div class="arrow">
          <RouterLink v-if="next" :to="`/blog/${next.slug}`">
            <span class="lnr text-white ti-arrow-right"></span>
          </RouterLink>
        </div>
        <div class="thumb">
          <RouterLink v-if="next" :to="`/blog/${next.slug}`">
            <img class="img-fluid" :src="assetUrl('img/post/next.png')" alt="" />
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
