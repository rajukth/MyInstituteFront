<script setup>
const styles = [
  { key: 'default', border: 'default-border', label: 'Default' },
  { key: 'primary', border: 'primary-border', label: 'Primary' },
  { key: 'success', border: 'success-border', label: 'Success' },
  { key: 'info', border: 'info-border', label: 'Info' },
  { key: 'warning', border: 'warning-border', label: 'Warning' },
  { key: 'danger', border: 'danger-border', label: 'Danger' },
  { key: 'link', border: 'link-border', label: 'Link' },
  { key: 'disable', border: 'disable', label: 'Disable' },
]
const arrowStyles = styles.filter((item) => item.key !== 'link' && item.key !== 'disable')
const sizes = [
  { cls: 'primary e-large', label: 'Extra Large' },
  { cls: 'success large', label: 'Large' },
  { cls: 'primary', label: 'Default' },
  { cls: 'success medium', label: 'Medium' },
  { cls: 'primary small', label: 'Small' },
]
</script>

<template>
  <section class="button-area">
    <div class="container box_1170 border-top-generic">
      <h3 class="text-heading">Sample Buttons</h3>

      <div class="button-group-area">
        <a
          v-for="item in styles"
          :key="'base-' + item.key"
          href="#"
          class="genric-btn"
          :class="item.key"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-10">
        <a
          v-for="item in styles"
          :key="'border-' + item.key"
          href="#"
          class="genric-btn"
          :class="item.border"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-40">
        <a
          v-for="item in styles"
          :key="'radius-' + item.key"
          href="#"
          class="genric-btn radius"
          :class="item.key"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-10">
        <a
          v-for="item in styles"
          :key="'border-radius-' + item.key"
          href="#"
          class="genric-btn radius"
          :class="item.border"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-40">
        <a
          v-for="item in styles"
          :key="'circle-' + item.key"
          href="#"
          class="genric-btn circle"
          :class="item.key"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-10">
        <a
          v-for="item in styles"
          :key="'border-circle-' + item.key"
          href="#"
          class="genric-btn circle"
          :class="item.border"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-40">
        <a
          v-for="item in arrowStyles"
          :key="'arrow-' + item.key"
          href="#"
          class="genric-btn circle arrow"
          :class="item.key"
          @click.prevent
        >
          {{ item.label }}<span class="lnr lnr-arrow-right"></span>
        </a>
      </div>

      <div class="button-group-area mt-10">
        <a
          v-for="item in arrowStyles"
          :key="'border-arrow-' + item.key"
          href="#"
          class="genric-btn circle arrow"
          :class="item.border"
          @click.prevent
        >
          {{ item.label }}<span class="lnr lnr-arrow-right"></span>
        </a>
      </div>

      <div class="button-group-area mt-40">
        <a
          v-for="item in sizes"
          :key="'size-' + item.label"
          href="#"
          class="genric-btn"
          :class="item.cls"
          @click.prevent
        >{{ item.label }}</a>
      </div>

      <div class="button-group-area mt-10">
        <a
          v-for="item in sizes"
          :key="'size-border-' + item.label"
          href="#"
          class="genric-btn"
          :class="item.cls.replace(/(\w+)/, '$1-border')"
          @click.prevent
        >{{ item.label }}</a>
      </div>
    </div>
  </section>
</template>
