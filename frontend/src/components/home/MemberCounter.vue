<script setup>
import { ref } from 'vue'
import { useCounterUp } from '../../composables/useCounterUp'

defineProps({
  stats: { type: Array, default: () => [] },
})

const root = ref(null)
useCounterUp(root)
</script>

<template>
  <section ref="root" class="member_counter">
    <div class="container">
      <div class="row">
        <div v-for="stat in stats" :key="stat.label" class="col-lg-3 col-sm-6">
          <div class="single_member_counter">
            <span class="counter">{{ stat.value }}</span>
            <h4>{{ stat.label }}</h4>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
