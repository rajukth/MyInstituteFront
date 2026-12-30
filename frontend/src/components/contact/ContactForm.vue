<script setup>
import { reactive, ref } from 'vue'
import { submitContact } from '../../api/services/contact'

const form = reactive({
  message: '',
  name: '',
  email: '',
  subject: '',
})

const errors = ref({})
const loading = ref(false)
const success = ref('')
const error = ref('')

function validate() {
  const next = {}
  if (!form.name.trim() || form.name.trim().length < 2) {
    next.name = 'Your name must consist of at least 2 characters'
  }
  if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
    next.email = 'Please enter a valid email address'
  }
  if (!form.subject.trim() || form.subject.trim().length < 4) {
    next.subject = 'Your subject must consist of at least 4 characters'
  }
  if (!form.message.trim() || form.message.trim().length < 20) {
    next.message = 'Your message must consist of at least 20 characters'
  }
  errors.value = next
  return Object.keys(next).length === 0
}

async function submit() {
  success.value = ''
  error.value = ''
  if (!validate() || loading.value) return
  loading.value = true
  try {
    const result = await submitContact({ ...form })
    success.value = result?.message || 'The message has been sent.'
    form.message = ''
    form.name = ''
    form.email = ''
    form.subject = ''
    errors.value = {}
  } catch (err) {
    error.value = err.message || 'Failed to send message.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="form-contact contact_form" action="#" method="post" id="contactForm" @submit.prevent="submit">
    <div class="row">
      <div class="col-12">
        <div class="form-group">
          <textarea
            v-model="form.message"
            class="form-control w-100"
            :class="{ 'is-invalid': errors.message }"
            name="message"
            id="message"
            cols="30"
            rows="9"
            placeholder="Enter Message"
          ></textarea>
          <small v-if="errors.message" class="text-danger">{{ errors.message }}</small>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="form-group">
          <input
            v-model="form.name"
            class="form-control"
            :class="{ 'is-invalid': errors.name }"
            name="name"
            id="name"
            type="text"
            placeholder="Enter your name"
          />
          <small v-if="errors.name" class="text-danger">{{ errors.name }}</small>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="form-group">
          <input
            v-model="form.email"
            class="form-control"
            :class="{ 'is-invalid': errors.email }"
            name="email"
            id="email"
            type="email"
            placeholder="Enter email address"
          />
          <small v-if="errors.email" class="text-danger">{{ errors.email }}</small>
        </div>
      </div>
      <div class="col-12">
        <div class="form-group">
          <input
            v-model="form.subject"
            class="form-control"
            :class="{ 'is-invalid': errors.subject }"
            name="subject"
            id="subject"
            type="text"
            placeholder="Enter Subject"
          />
          <small v-if="errors.subject" class="text-danger">{{ errors.subject }}</small>
        </div>
      </div>
    </div>
    <div class="form-group mt-3">
      <button type="submit" class="button button-contactForm btn_1" :disabled="loading">
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>
    </div>
    <p v-if="success" class="text-success mb-0">{{ success }}</p>
    <p v-if="error" class="text-danger mb-0">{{ error }}</p>
  </form>
</template>
