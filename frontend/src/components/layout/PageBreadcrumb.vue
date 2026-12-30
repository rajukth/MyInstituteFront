<script setup>
defineProps({
  title: { type: String, required: true },
  current: { type: String, default: '' },
  separator: { type: String, default: '/' },
})
</script>

<template>
  <section class="breadcrumb breadcrumb_bg">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="breadcrumb_iner text-center">
            <div class="breadcrumb_iner_item">
              <h2>{{ title }}</h2>
              <p>Home<span>{{ separator }}</span>{{ current || title }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
