<script setup>
import { nextTick, ref, watch } from 'vue'
import SectionTitle from '../common/SectionTitle.vue'
import { useOwlCarousel } from '../../composables/useOwlCarousel'

const props = defineProps({
  items: { type: Array, default: () => [] },
  padded: { type: Boolean, default: false },
})

const sliderRef = ref(null)

const { init, destroy } = useOwlCarousel(sliderRef, () => ({
  items: 1,
  loop: true,
  dots: true,
  autoplay: true,
  autoplayHoverPause: true,
  autoplayTimeout: 5000,
  nav: false,
}))

watch(
  () => props.items.length,
  async () => {
    await nextTick()
    destroy()
    init()
  },
)
</script>

<template>
  <section class="testimonial_part" :class="{ section_padding: padded }">
    <div class="container-fluid">
      <div class="row justify-content-center">
        <div class="col-xl-5">
          <SectionTitle eyebrow="testimonials" title="What Our Students Say" />
        </div>
      </div>
      <div class="row">
        <div class="col-lg-12">
          <div ref="sliderRef" class="textimonial_iner owl-carousel">
            <div
              v-for="item in items"
              :key="item.id"
              class="testimonial_slider"
            >
              <div class="row align-items-center">
                <div class="col-lg-8 col-xl-8">
                  <div class="testimonial_slider_text">
                    <p>{{ item.quote }}</p>
                    <h4>{{ item.studentName }}</h4>
                    <h5>{{ item.role }}</h5>
                  </div>
                </div>
                <div class="col-lg-4 col-xl-4">
                  <div class="testimonial_slider_img">
                    <img :src="item.image" :alt="item.studentName" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
/* Show one testimonial per slide and keep the carousel centered. */
.testimonial_part .textimonial_iner {
  margin-left: 0;
}

.testimonial_part .textimonial_iner .owl-dots {
  margin-left: 0;
}

.testimonial_part .testimonial_slider_img img {
  width: 100%;
  max-width: 320px;
  height: auto;
  display: block;
  margin: 0 auto;
}
</style>
