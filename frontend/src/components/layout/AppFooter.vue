<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useSiteStore } from '../../stores/site'
import NewsletterForm from '../common/NewsletterForm.vue'
import SocialLinks from '../common/SocialLinks.vue'

const siteStore = useSiteStore()
const settings = computed(() => siteStore.settings)
const footer = computed(() => settings.value?.footer)
</script>

<template>
  <footer v-if="settings && footer" class="footer-area">
    <div class="container">
      <div class="row justify-content-between">
        <div class="col-sm-6 col-md-4 col-xl-3">
          <div class="single-footer-widget footer_1">
            <RouterLink to="/">
              <img :src="settings.brand.logo" :alt="settings.brand.name" />
            </RouterLink>
            <p v-for="(line, index) in footer.description" :key="index">{{ line }}</p>
          </div>
        </div>

        <div class="col-sm-6 col-md-4 col-xl-4">
          <div class="single-footer-widget footer_2">
            <h4>{{ footer.newsletterTitle }}</h4>
            <p>{{ footer.newsletterText }}</p>
            <NewsletterForm variant="footer" />
            <SocialLinks :socials="footer.socials" />
          </div>
        </div>

        <div class="col-xl-3 col-sm-6 col-md-4">
          <div class="single-footer-widget footer_2">
            <h4>Contact us</h4>
            <div class="contact_info">
              <p v-for="item in footer.contact" :key="item.label">
                <span>{{ item.label }} :</span> {{ item.value }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container-fluid">
      <div class="row">
        <div class="col-lg-12">
          <div class="copyright_part_text text-center">
            <div class="row">
              <div class="col-lg-12">
                <p class="footer-text m-0">{{ footer.copyright }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
