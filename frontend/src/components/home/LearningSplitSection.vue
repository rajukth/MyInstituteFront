<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  section: { type: Object, required: true },
})
</script>

<template>
  <section v-if="section.isAdvance" class="advance_feature learning_part">
    <div class="container">
      <div class="row align-items-sm-center align-items-xl-stretch">
        <div class="col-md-6 col-lg-6">
          <div class="learning_member_text">
            <h5>{{ section.eyebrow }}</h5>
            <h2>{{ section.title }}</h2>
            <p>{{ section.text }}</p>
            <div class="row">
              <div
                v-for="card in section.cards || []"
                :key="card.title"
                class="col-sm-6 col-md-12 col-lg-6"
              >
                <div class="learning_member_text_iner">
                  <span :class="card.icon"></span>
                  <h4>{{ card.title }}</h4>
                  <p>{{ card.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6 col-md-6">
          <div class="learning_img">
            <img :src="section.image" :alt="section.imageAlt || section.title" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <section v-else class="learning_part">
    <div class="container">
      <div class="row align-items-sm-center align-items-lg-stretch">
        <div class="col-md-7 col-lg-7">
          <div class="learning_img">
            <img :src="section.image" :alt="section.imageAlt || section.title" />
          </div>
        </div>
        <div class="col-md-5 col-lg-5">
          <div class="learning_member_text">
            <h5>{{ section.eyebrow }}</h5>
            <h2>{{ section.title }}</h2>
            <p>{{ section.text }}</p>
            <ul v-if="section.bullets?.length">
              <li v-for="bullet in section.bullets" :key="bullet.text">
                <span :class="bullet.icon"></span>{{ bullet.text }}
              </li>
            </ul>
            <RouterLink v-if="section.ctaLabel" :to="section.ctaTo || '/about'" class="btn_1">
              {{ section.ctaLabel }}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
