<script setup>
import { computed } from 'vue'
import { assetUrl } from '../../utils/assets.js'

const props = defineProps({
  rating: { type: Number, default: 0 },
  showValue: { type: Boolean, default: false },
  valueText: { type: String, default: '' },
  bare: { type: Boolean, default: false },
})

const filled = computed(() => Math.max(0, Math.min(5, Math.round(props.rating))))
const label = computed(() =>
  props.valueText ? props.valueText : `${props.rating.toFixed(1)} Ratings`,
)
</script>

<template>
  <div v-if="bare" class="rating">
    <a v-for="star in 5" :key="star" href="#" @click.prevent>
      <img
        :src="star <= filled ? assetUrl('img/icon/color_star.svg') : assetUrl('img/icon/star.svg')"
        alt=""
      />
    </a>
  </div>
  <div v-else class="author_rating">
    <div class="rating">
      <a v-for="star in 5" :key="star" href="#" @click.prevent>
        <img
          :src="star <= filled ? assetUrl('img/icon/color_star.svg') : assetUrl('img/icon/star.svg')"
          alt=""
        />
      </a>
    </div>
    <p v-if="showValue">{{ label }}</p>
  </div>
</template>
