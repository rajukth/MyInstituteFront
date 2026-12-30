<script setup>
import { ref } from 'vue'
import { subscribeNewsletter } from '../../api/services/contact'

defineProps({
  variant: { type: String, default: 'footer' },
})

const email = ref('')
const loading = ref(false)
const success = ref('')
const error = ref('')

async function submit() {
  if (loading.value) return
  loading.value = true
  success.value = ''
  error.value = ''
  try {
    const result = await subscribeNewsletter(email.value)
    success.value = result?.message || 'Subscribed successfully.'
    email.value = ''
  } catch (err) {
    error.value = err.message || 'Subscription failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form v-if="variant === 'sidebar'" action="#" @submit.prevent="submit">
    <div class="form-group">
      <input
        v-model.trim="email"
        type="email"
        class="form-control"
        placeholder="Enter email"
        required
      />
    </div>
    <button class="button rounded-0 primary-bg text-white w-100 btn_1" type="submit" :disabled="loading">
      {{ loading ? 'Subscribing...' : 'Subscribe' }}
    </button>
    <p v-if="success" class="form-text text-success mt-2 mb-0">{{ success }}</p>
    <p v-if="error" class="form-text text-danger mt-2 mb-0">{{ error }}</p>
  </form>

  <form v-else action="#" @submit.prevent="submit">
    <div class="form-group">
      <div class="input-group mb-3">
        <input
          v-model.trim="email"
          type="email"
          class="form-control"
          placeholder="Enter email address"
          aria-label="Email address"
        />
        <div class="input-group-append">
          <button class="btn btn_1" type="submit" :disabled="loading" aria-label="Subscribe">
            <i class="ti-angle-right"></i>
          </button>
        </div>
      </div>
    </div>
    <p v-if="success" class="text-success mb-0">{{ success }}</p>
    <p v-if="error" class="text-danger mb-0">{{ error }}</p>
  </form>
</template>
