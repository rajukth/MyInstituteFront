<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { institute } from '../../config/institute.js'
const MAP_CENTER = { lat: institute.location.lat, lng: institute.location.lng }
const MAP_ZOOM = institute.location.zoom
const CALLBACK_NAME = '__etrainGoogleMapsInit'
const LOAD_TIMEOUT_MS = 15000

const grayStyles = [
  { featureType: 'all', stylers: [{ saturation: -50 }, { lightness: 20 }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#6376e7' }] },
]
    /*<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2193.7701051583654!2d88.00060203129031!3d26.656582948981587!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e5bb49e08ff3ed%3A0x727c07b584ad21b1!2sRoshan%20Giri!5e1!3m2!1sen!2snp!4v1798620883523!5m2!1sen!2snp" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>*/
const mapEl = ref(null)
const status = ref('idle')
const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim()

// Keyless Google Maps embed used when no JavaScript API key is configured.
const embedUrl = `https://www.google.com/maps?q=${MAP_CENTER.lat},${MAP_CENTER.lng}&z=${MAP_ZOOM}&hl=en&output=embed`
const showMap = computed(() => Boolean(apiKey) && status.value !== 'failed')

let loadPromise = null
let isMounted = true
let previousAuthFailure = null
let authFailureHandler = null

function hasMapsApi() {
  return Boolean(window.google?.maps?.Map || window.google?.maps?.importLibrary)
}

function loadGoogleMaps(key) {
  if (hasMapsApi()) return Promise.resolve()
  if (loadPromise) return loadPromise

  loadPromise = new Promise((resolve, reject) => {
    let settled = false

    function cleanup() {
      window.clearTimeout(timer)
      if (window[CALLBACK_NAME]) delete window[CALLBACK_NAME]
    }

    function finish(error) {
      if (settled) return
      settled = true
      cleanup()
      if (error) {
        loadPromise = null
        reject(error)
      } else {
        resolve()
      }
    }

    const timer = window.setTimeout(
      () => finish(new Error('Google Maps timed out')),
      LOAD_TIMEOUT_MS,
    )

    window[CALLBACK_NAME] = () => {
      if (hasMapsApi()) finish()
      else finish(new Error('Google Maps unavailable'))
    }

    const existing = document.querySelector('script[data-google-maps]')
    if (existing) {
      existing.addEventListener('error', () => finish(new Error('Google Maps failed to load')), {
        once: true,
      })
      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=${CALLBACK_NAME}`
    script.async = true
    script.defer = true
    script.dataset.googleMaps = 'true'
    script.addEventListener('error', () => finish(new Error('Google Maps failed to load')), {
      once: true,
    })
    document.head.appendChild(script)
  })

  return loadPromise
}

onMounted(async () => {
  if (!apiKey) {
    status.value = 'missing'
    return
  }

  previousAuthFailure = window.gm_authFailure
  authFailureHandler = () => {
    if (isMounted) status.value = 'failed'
    if (typeof previousAuthFailure === 'function') previousAuthFailure()
  }
  window.gm_authFailure = authFailureHandler

  status.value = 'loading'
  try {
    await loadGoogleMaps(apiKey)
    if (window.google?.maps?.importLibrary) {
      await window.google.maps.importLibrary('maps')
    }
    if (!isMounted || !mapEl.value || !window.google?.maps?.Map) {
      if (isMounted) status.value = 'failed'
      return
    }
    new window.google.maps.Map(mapEl.value, {
      center: MAP_CENTER,
      zoom: MAP_ZOOM,
      styles: grayStyles,
      scrollwheel: false,
    })
    status.value = 'ready'
  } catch {
    if (isMounted) status.value = 'failed'
  }
})

onBeforeUnmount(() => {
  isMounted = false
  if (authFailureHandler && window.gm_authFailure === authFailureHandler) {
    if (typeof previousAuthFailure === 'function') {
      window.gm_authFailure = previousAuthFailure
    } else {
      delete window.gm_authFailure
    }
  }
})
</script>

<template>
  <div class="d-none d-sm-block mb-5 pb-4">
    <div v-if="showMap" ref="mapEl" id="map" class="contact-map"></div>
    <iframe
      v-else-if="!apiKey"
      :src="embedUrl"
      class="contact-map contact-map-embed"
      :title="`${institute.name} location map`"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    ></iframe>
    <div v-else class="contact-map-fallback d-flex align-items-center justify-content-center">
      Map preview unavailable. Check VITE_GOOGLE_MAPS_API_KEY and the key's API restrictions.
    </div>
  </div>
</template>

<style scoped>
.contact-map,
.contact-map-fallback {
  height: 480px;
}

.contact-map-embed {
  width: 100%;
  border: 0;
  display: block;
  filter: grayscale(0.85) contrast(0.95);
}

.contact-map-fallback {
  background: #eef1f5;
  color: #556172;
  padding: 0 24px;
  text-align: center;
}
</style>
