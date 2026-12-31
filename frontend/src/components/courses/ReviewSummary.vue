<script setup>
import { assetUrl } from '../../utils/assets.js'
</script>

<template>
  <div class="review-top row pt-40">
    <div class="col-lg-12">
      <h6 class="mb-15">Provide Your Rating</h6>
      <div
        v-for="(row, index) in [
          { label: 'Quality', text: 'Outstanding' },
          { label: 'Puncuality', text: 'Outstanding' },
          { label: 'Quality', text: 'Outstanding' },
        ]"
        :key="index"
        class="d-flex flex-row reviews justify-content-between"
      >
        <span>{{ row.label }}</span>
        <div class="rating">
          <a v-for="star in 5" :key="star" href="#" @click.prevent>
            <img
              :src="star <= 4 ? assetUrl('img/icon/color_star.svg') : assetUrl('img/icon/star.svg')"
              alt=""
            />
          </a>
        </div>
        <span>{{ row.text }}</span>
      </div>
    </div>
  </div>
</template>
