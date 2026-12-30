<script setup>
import { ref } from 'vue'
import ElementSection from './ElementSection.vue'
import { useNiceSelect } from '../../composables/useNiceSelect'

defineProps({
  cityOptions: { type: Array, default: () => [] },
  countryOptions: { type: Array, default: () => [] },
  languageOptions: { type: Array, default: () => [] },
  switches: { type: Array, default: () => [] },
  checkboxes: { type: Array, default: () => [] },
  radios: { type: Array, default: () => [] },
})

const root = ref(null)
useNiceSelect(root)
</script>

<template>
  <ElementSection>
    <div ref="root" class="row">
      <div class="col-lg-8 col-md-8">
        <h3 class="mb-30">Form Element</h3>
        <form action="#" @submit.prevent>
          <div class="mt-10">
            <input type="text" name="first_name" placeholder="First Name" required class="single-input" />
          </div>
          <div class="mt-10">
            <input type="text" name="last_name" placeholder="Last Name" required class="single-input" />
          </div>
          <div class="mt-10">
            <input type="text" name="subject" placeholder="Subject" required class="single-input" />
          </div>
          <div class="mt-10">
            <input type="email" name="email" placeholder="Email address" required class="single-input" />
          </div>
          <div class="input-group-icon mt-10">
            <div class="icon"><i class="fa fa-thumb-tack" aria-hidden="true"></i></div>
            <input type="text" name="address" placeholder="Address" required class="single-input" />
          </div>
          <div class="input-group-icon mt-10">
            <div class="icon"><i class="fa fa-plane" aria-hidden="true"></i></div>
            <div class="form-select">
              <select aria-label="City">
                <option value="">City</option>
                <option v-for="city in cityOptions" :key="city" :value="city">{{ city }}</option>
              </select>
            </div>
          </div>
          <div class="input-group-icon mt-10">
            <div class="icon"><i class="fa fa-globe" aria-hidden="true"></i></div>
            <div class="form-select">
              <select aria-label="Country">
                <option value="">Country</option>
                <option v-for="country in countryOptions" :key="country" :value="country">
                  {{ country }}
                </option>
              </select>
            </div>
          </div>
          <div class="mt-10">
            <textarea class="single-textarea" placeholder="Message"></textarea>
          </div>
          <div class="mt-10">
            <input type="text" name="primary_color" placeholder="Primary color" class="single-input-primary" />
          </div>
          <div class="mt-10">
            <input type="text" name="accent_color" placeholder="Accent color" class="single-input-accent" />
          </div>
          <div class="mt-10">
            <input type="text" name="secondary_color" placeholder="Secondary color" class="single-input-secondary" />
          </div>
        </form>
      </div>

      <div class="col-lg-3 col-md-4 mt-sm-30">
        <div class="single-element-widget">
          <h3 class="mb-30">Switches</h3>
          <div
            v-for="item in switches"
            :key="item.id"
            class="switch-wrap d-flex justify-content-between"
          >
            <p>{{ item.label }}</p>
            <div :class="item.wrapper">
              <input :id="item.id" type="checkbox" :checked="item.checked" />
              <label :for="item.id"></label>
            </div>
          </div>
        </div>

        <div class="single-element-widget mt-30">
          <h3 class="mb-30">Selectboxes</h3>
          <div class="default-select">
            <select aria-label="Language">
              <option v-for="language in languageOptions" :key="language" :value="language">
                {{ language }}
              </option>
            </select>
          </div>
        </div>

        <div class="single-element-widget mt-30">
          <h3 class="mb-30">Checkboxes</h3>
          <div
            v-for="item in checkboxes"
            :key="item.id"
            class="switch-wrap d-flex justify-content-between"
          >
            <p>{{ item.label }}</p>
            <div :class="item.wrapper">
              <input
                :id="item.id"
                type="checkbox"
                :checked="item.checked"
                :disabled="item.disabled"
              />
              <label :for="item.id"></label>
            </div>
          </div>
        </div>

        <div class="single-element-widget mt-30">
          <h3 class="mb-30">Radios</h3>
          <div
            v-for="item in radios"
            :key="item.id"
            class="switch-wrap d-flex justify-content-between"
          >
            <p>{{ item.label }}</p>
            <div :class="item.wrapper">
              <input
                :id="item.id"
                type="checkbox"
                :checked="item.checked"
                :disabled="item.disabled"
              />
              <label :for="item.id"></label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </ElementSection>
</template>
