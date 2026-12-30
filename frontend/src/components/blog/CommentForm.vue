<script setup>
import { reactive, ref } from 'vue'
import { useBlogsStore } from '../../stores/blogs'

const props = defineProps({
  slug: { type: String, required: true },
})

const blogsStore = useBlogsStore()
const form = reactive({ name: '', email: '', website: '', message: '' })
const loading = ref(false)
const success = ref('')
const error = ref('')

async function submit() {
  if (loading.value) return
  error.value = ''
  success.value = ''
  if (!form.name.trim() || !form.message.trim()) {
    error.value = 'Please enter your name and comment.'
    return
  }
  loading.value = true
  try {
    await blogsStore.submitComment(props.slug, {
      name: form.name,
      email: form.email,
      website: form.website,
      message: form.message,
    })
    form.name = ''
    form.email = ''
    form.website = ''
    form.message = ''
    success.value = 'Your comment has been posted.'
  } catch (err) {
    error.value = err.message || 'Failed to post comment.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="form-contact comment_form" action="#" id="commentForm" @submit.prevent="submit">
    <div class="row">
      <div class="col-12">
        <div class="form-group">
          <textarea
            v-model="form.message"
            class="form-control w-100"
            name="comment"
            id="comment"
            cols="30"
            rows="9"
            placeholder="Write Comment"
          ></textarea>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="form-group">
          <input
            v-model="form.name"
            class="form-control"
            name="name"
            id="name"
            type="text"
            placeholder="Name"
          />
        </div>
      </div>
      <div class="col-sm-6">
        <div class="form-group">
          <input
            v-model="form.email"
            class="form-control"
            name="email"
            id="email"
            type="email"
            placeholder="Email"
          />
        </div>
      </div>
      <div class="col-12">
        <div class="form-group">
          <input
            v-model="form.website"
            class="form-control"
            name="website"
            id="website"
            type="text"
            placeholder="Website"
          />
        </div>
      </div>
    </div>
    <div class="form-group">
      <button type="submit" class="button btn_1 button-contactForm" :disabled="loading">
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>
    </div>
    <p v-if="success" class="text-success mb-0">{{ success }}</p>
    <p v-if="error" class="text-danger mb-0">{{ error }}</p>
  </form>
</template>
