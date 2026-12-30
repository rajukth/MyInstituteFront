<script setup>
defineProps({
  outline: { type: Array, default: () => [] },
})
</script>

<template>
  <ul class="course_list">
    <li
      v-for="item in outline"
      :key="item.title"
      class="justify-content-between align-items-center d-flex"
    >
      <p>{{ item.title }}</p>
      <a class="btn_2 text-uppercase" href="#" @click.prevent>View Details</a>
    </li>
  </ul>
</template>
