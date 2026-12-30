<script setup>
import { ref } from 'vue'
import { submitCourseFeedback } from '../../api/services/courses'

const props = defineProps({
  slug: { type: String, required: true },
})

const feedback = ref('')
const loading = ref(false)
const submitted = ref(false)
const error = ref('')

async function submit() {
  if (loading.value) return
  loading.value = true
  submitted.value = false
  error.value = ''
  try {
    await submitCourseFeedback(props.slug, { feedback: feedback.value })
    feedback.value = ''
    submitted.value = true
  } catch (err) {
    error.value = err.message || 'Failed to send feedback.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="feedeback">
    <h6>Your Feedback</h6>
    <textarea v-model="feedback" name="feedback" class="form-control" cols="10" rows="10"></textarea>
    <div class="mt-10 text-right">
      <a href="#" class="btn_1" @click.prevent="submit">
        {{ loading ? 'Sending...' : 'Read more' }}
      </a>
    </div>
    <p v-if="submitted" class="text-success mt-2 mb-0">Thanks for your feedback.</p>
    <p v-if="error" class="text-danger mt-2 mb-0">{{ error }}</p>
  </div>
</template>
