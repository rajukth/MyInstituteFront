<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import SectionTitle from '../common/SectionTitle.vue'
import { useOwlCarousel } from '../../composables/useOwlCarousel'

const props = defineProps({
  items: { type: Array, default: () => [] },
  padded: { type: Boolean, default: false },
})

const sliderRef = ref(null)

const slides = computed(() => {
  const pairs = []
  for (let i = 0; i < props.items.length; i += 2) {
    pairs.push([props.items[i], props.items[i + 1] || props.items[0]])
  }
  return pairs
})

const { init, destroy } = useOwlCarousel(sliderRef, () => ({
  items: 1,
  loop: true,
  dots: true,
  autoplay: true,
  autoplayHoverPause: true,
  autoplayTimeout: 5000,
  nav: false,
  responsive: {
    0: { margin: 15 },
    600: { margin: 10 },
    1000: { margin: 10 },
  },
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
          <SectionTitle eyebrow="tesimonials" title="Happy Students" />
        </div>
      </div>
      <div class="row">
        <div class="col-lg-12">
          <div ref="sliderRef" class="textimonial_iner owl-carousel">
            <div v-for="(pair, index) in slides" :key="index" class="testimonial_slider">
              <div class="row">
                <div class="col-lg-8 col-xl-4 col-sm-8 align-self-center">
                  <div class="testimonial_slider_text">
                    <p>{{ pair[0].quote }}</p>
                    <h4>{{ pair[0].studentName }}</h4>
                    <h5>{{ pair[0].role }}</h5>
                  </div>
                </div>
                <div class="col-lg-4 col-xl-2 col-sm-4">
                  <div class="testimonial_slider_img">
                    <img :src="pair[0].image" alt="#" />
                  </div>
                </div>
                <div class="col-xl-4 d-none d-xl-block">
                  <div class="testimonial_slider_text">
                    <p>{{ pair[1].quote }}</p>
                    <h4>{{ pair[1].studentName }}</h4>
                    <h5>{{ pair[1].role }}</h5>
                  </div>
                </div>
                <div class="col-xl-2 d-none d-xl-block">
                  <div class="testimonial_slider_img">
                    <img :src="pair[1].image" alt="#" />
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
