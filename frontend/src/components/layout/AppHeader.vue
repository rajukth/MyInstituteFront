<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useSiteStore } from '../../stores/site'
import { useStickyHeader } from '../../composables/useStickyHeader'

const route = useRoute()
const siteStore = useSiteStore()
const { isSticky } = useStickyHeader()

const mobileOpen = ref(false)
const dropdownOpen = ref(false)
const headerRef = ref(null)

const settings = computed(() => siteStore.settings)
const isHome = computed(() => route.path === '/')

function isActive(to) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

function closeMenus() {
  mobileOpen.value = false
  dropdownOpen.value = false
}

function onDocumentClick(event) {
  if (dropdownOpen.value && headerRef.value && !headerRef.value.contains(event.target)) {
    dropdownOpen.value = false
  }
}

watch(() => route.fullPath, closeMenus)

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <header
    v-if="settings"
    ref="headerRef"
    class="main_menu"
    :class="[
      isHome ? 'home_menu' : 'single_page_menu',
      { menu_fixed: isSticky, animated: isSticky, fadeInDown: isSticky },
    ]"
  >
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-12">
          <nav class="navbar navbar-expand-lg navbar-light">
            <RouterLink v-if="isHome" class="navbar-brand" to="/">
              <img :src="settings.brand.logo" :alt="settings.brand.name" />
            </RouterLink>
            <template v-else>
              <RouterLink class="navbar-brand logo_1" to="/">
                <img src="/img/single_page_logo.png" :alt="settings.brand.name" />
              </RouterLink>
              <RouterLink class="navbar-brand logo_2" to="/">
                <img :src="settings.brand.logo" :alt="settings.brand.name" />
              </RouterLink>
            </template>

            <button
              class="navbar-toggler"
              type="button"
              aria-controls="navbarSupportedContent"
              :aria-expanded="mobileOpen"
              aria-label="Toggle navigation"
              @click="mobileOpen = !mobileOpen"
            >
              <span class="navbar-toggler-icon"></span>
            </button>

            <div
              id="navbarSupportedContent"
              class="collapse navbar-collapse main-menu-item justify-content-end"
              :class="{ show: mobileOpen }"
            >
              <ul class="navbar-nav align-items-center">
                <template v-for="item in settings.nav" :key="item.label">
                  <li v-if="item.children" class="nav-item dropdown" :class="{ show: dropdownOpen }">
                    <a
                      class="nav-link dropdown-toggle"
                      href="#"
                      role="button"
                      aria-haspopup="true"
                      :aria-expanded="dropdownOpen"
                      @click.prevent="dropdownOpen = !dropdownOpen"
                    >
                      {{ item.label }}
                    </a>
                    <div class="dropdown-menu" :class="{ show: dropdownOpen }">
                      <RouterLink
                        v-for="child in item.children"
                        :key="child.to + child.label"
                        class="dropdown-item"
                        :to="child.to"
                      >
                        {{ child.label }}
                      </RouterLink>
                    </div>
                  </li>
                  <li v-else class="nav-item" :class="{ active: isActive(item.to) }">
                    <RouterLink class="nav-link" :to="item.to">{{ item.label }}</RouterLink>
                  </li>
                </template>

                <li class="d-none d-lg-block">
                  <RouterLink class="btn_1" :to="settings.ctaTo || '/contact'">
                    {{ settings.ctaLabel || 'Get a Quote' }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </header>
</template>

<style>
/* Keep the current nav item readable over the transparent inner-page header. */
.main_menu.single_page_menu .main-menu-item .nav-item.active > .nav-link {
  color: #fff;
}

.main_menu.single_page_menu.menu_fixed .main-menu-item .nav-item.active > .nav-link {
  color: #000;
}
</style>
