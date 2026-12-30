import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'

export function useCounterUp(targetRef) {
  let initialized = false

  const init = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    const $counters = $(targetRef.value).find('.counter')
    if (!$counters.length || typeof $counters.counterUp !== 'function') return
    $counters.counterUp({ time: 2000 })
    initialized = true
  }

  onMounted(async () => {
    await nextTick()
    if (!initialized) init()
  })

  watch(
    () => targetRef.value?.querySelectorAll('.counter')?.length,
    async () => {
      await nextTick()
      init()
    },
  )

  onBeforeUnmount(() => {
    initialized = false
  })

  return { init }
}
