<script setup>
import ElementSection from './ElementSection.vue'

defineProps({
  headings: { type: Array, default: () => [] },
  unorderedList: { type: Array, default: () => [] },
  orderedList: { type: Array, default: () => [] },
})
</script>

<template>
  <ElementSection>
    <div class="row">
      <div class="col-md-4">
        <h3 class="mb-20">Image Gallery</h3>
        <div class="typography">
          <component
            :is="`h${index + 1}`"
            v-for="(heading, index) in headings.slice(0, 6)"
            :key="index"
          >
            {{ heading }}
          </component>
        </div>
      </div>
      <div class="col-md-4 mt-sm-30">
        <h3 class="mb-20">Unordered List</h3>
        <div>
          <ul class="unordered-list">
            <li v-for="(item, index) in unorderedList" :key="item">
              {{ item }}
              <ul v-if="index === 2">
                <li>
                  Addiction When Gambling Becomes
                  <ul>
                    <li>Protective Preventative Maintenance</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
      <div class="col-md-4 mt-sm-30">
        <h3 class="mb-20">Ordered List</h3>
        <div>
          <ol class="ordered-list">
            <li v-for="(item, index) in orderedList" :key="item">
              <span>{{ item }}</span>
              <template v-if="index === 2">
                <ol class="ordered-list-alpha">
                  <li>
                    <span>Addiction When Gambling Becomes</span>
                    <ol class="ordered-list-roman">
                      <li><span>Protective Preventative Maintenance</span></li>
                    </ol>
                  </li>
                </ol>
              </template>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </ElementSection>
</template>
