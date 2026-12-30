<script setup>
import ReviewSummary from './ReviewSummary.vue'
import FeedbackForm from './FeedbackForm.vue'
import ReviewItem from './ReviewItem.vue'

defineProps({
  course: { type: Object, required: true },
})
</script>

<template>
  <div class="col-lg-4 right-contents">
    <div class="sidebar_top">
      <ul>
        <li>
          <a class="justify-content-between d-flex" href="#" @click.prevent>
            <p>Trainer's Name</p>
            <span class="color">{{ course.instructor.name }}</span>
          </a>
        </li>
        <li>
          <a class="justify-content-between d-flex" href="#" @click.prevent>
            <p>Course Fee</p>
            <span>${{ course.price }}</span>
          </a>
        </li>
        <li>
          <a class="justify-content-between d-flex" href="#" @click.prevent>
            <p>Available Seats</p>
            <span>{{ course.availableSeats }}</span>
          </a>
        </li>
        <li>
          <a class="justify-content-between d-flex" href="#" @click.prevent>
            <p>Schedule</p>
            <span>{{ course.schedule }}</span>
          </a>
        </li>
      </ul>
      <a href="#" class="btn_1 d-block" @click.prevent>Enroll the course</a>
    </div>

    <h4 class="title">Reviews</h4>
    <div class="content">
      <ReviewSummary />
      <FeedbackForm :slug="course.slug" />
      <div class="comments-area mb-30">
        <ReviewItem v-for="review in course.reviews" :key="review.id" :review="review" />
      </div>
    </div>
  </div>
</template>
