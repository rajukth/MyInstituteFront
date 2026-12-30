<script setup>
defineProps({
  comment: { type: Object, required: true },
})
</script>

<template>
  <div class="comment-list">
    <div class="single-comment justify-content-between d-flex">
      <div class="user justify-content-between d-flex">
        <div class="thumb">
          <img :src="comment.avatar" :alt="comment.name" />
        </div>
        <div class="desc">
          <p class="comment">{{ comment.text }}</p>
          <div class="d-flex justify-content-between">
            <div class="d-flex align-items-center">
              <h5>
                <a href="#" @click.prevent>{{ comment.name }}</a>
              </h5>
              <p class="date">{{ comment.date }}</p>
            </div>
            <div class="reply-btn">
              <a href="#" class="btn-reply text-uppercase" @click.prevent>reply</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
