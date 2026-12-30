<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
})

const emit = defineEmits(['change'])

const pages = computed(() => {
  const total = Math.max(1, props.totalPages)
  return Array.from({ length: total }, (_, index) => index + 1)
})

function go(page) {
  if (page < 1 || page > props.totalPages || page === props.page) return
  emit('change', page)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="blog-pagination justify-content-center d-flex">
    <ul class="pagination">
      <li class="page-item" :class="{ disabled: page <= 1 }">
        <a href="#" class="page-link" aria-label="Previous" @click.prevent="go(page - 1)">
          <i class="ti-angle-left"></i>
        </a>
      </li>
      <li
        v-for="item in pages"
        :key="item"
        class="page-item"
        :class="{ active: item === page }"
      >
        <a href="#" class="page-link" @click.prevent="go(item)">{{ item }}</a>
      </li>
      <li class="page-item" :class="{ disabled: page >= totalPages }">
        <a href="#" class="page-link" aria-label="Next" @click.prevent="go(page + 1)">
          <i class="ti-angle-right"></i>
        </a>
      </li>
    </ul>
  </nav>
</template>
