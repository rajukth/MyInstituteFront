<script setup>
import { computed } from 'vue'
import PageBreadcrumb from '../components/layout/PageBreadcrumb.vue'
import MapEmbed from '../components/contact/MapEmbed.vue'
import ContactForm from '../components/contact/ContactForm.vue'
import ContactInfoCard from '../components/contact/ContactInfoCard.vue'
import { useSiteStore } from '../stores/site'

const siteStore = useSiteStore()
const contactInfo = computed(() => siteStore.settings?.contactInfo || [])
</script>

<template>
  <PageBreadcrumb title="Contact us" current="Contact us" />
  <section class="contact-section section_padding">
    <div class="container">
      <MapEmbed />

      <div class="row">
        <div class="col-12">
          <h2 class="contact-title">Get in Touch</h2>
        </div>
        <div class="col-lg-8">
          <ContactForm />
        </div>
        <div class="col-lg-4">
          <ContactInfoCard v-for="item in contactInfo" :key="item.title" :item="item" />
        </div>
      </div>
    </div>
  </section>
</template>
