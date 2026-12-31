<script setup>
import { RouterLink } from 'vue-router'
import { institute } from '../../config/institute.js'
</script>

<template>
  <section class="banner_part">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 col-xl-6">
          <div class="banner_text">
            <div class="banner_text_iner">
              <h5>IT Training &amp; Tuition Classes for Grade 8–12</h5>
              <h1>Start Your IT Career with {{ institute.name }}</h1>
              <p>
                Learn web development, graphic design, office applications, and computer
                fundamentals through hands-on IT training — plus tuition classes for Grade 8 to
                12 in a supportive, career-focused learning environment at {{ institute.name }}.
              </p>
              <RouterLink to="/courses" class="btn_1">View Course </RouterLink>
              <RouterLink to="/contact" class="btn_2">Get Started </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
