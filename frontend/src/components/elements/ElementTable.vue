<script setup>
import ElementSection from './ElementSection.vue'

defineProps({
  rows: { type: Array, default: () => [] },
})
</script>

<template>
  <ElementSection title="Table">
    <div class="progress-table-wrap">
      <div class="progress-table">
        <div class="table-head">
          <div class="serial">#</div>
          <div class="country">Countries</div>
          <div class="visit">Visits</div>
          <div class="percentage">Percentages</div>
        </div>
        <div v-for="row in rows" :key="row.serial" class="table-row">
          <div class="serial">{{ row.serial }}</div>
          <div class="country">
            <img :src="row.flag" alt="flag" />{{ row.country }}
          </div>
          <div class="visit">{{ row.visits }}</div>
          <div class="percentage">
            <div class="progress">
              <div
                class="progress-bar"
                :class="`color-${row.color}`"
                role="progressbar"
                :style="{ width: row.percent + '%' }"
                :aria-valuenow="row.percent"
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ElementSection>
</template>
