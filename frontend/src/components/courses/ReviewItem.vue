<script setup>
import RatingStars from '../common/RatingStars.vue'

defineProps({
  review: { type: Object, required: true },
})
</script>

<template>
  <div class="comment-list">
    <div class="single-comment single-reviews justify-content-between d-flex">
      <div class="user justify-content-between d-flex">
        <div class="thumb">
          <img :src="review.avatar" :alt="review.name" />
        </div>
        <div class="desc">
          <h5>
            <a href="#" @click.prevent>{{ review.name }}</a>
          </h5>
          <RatingStars :rating="review.rating" bare />
          <p class="comment">{{ review.comment }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
