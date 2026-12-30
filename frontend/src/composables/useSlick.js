import { onBeforeUnmount, onMounted } from 'vue'

export function useSlick(targetRef, optionsFactory) {
  let $el = null

  const destroy = () => {
    const $ = window.jQuery
    if (!$ || !$el || !$el.length) return
    try {
      if ($el.hasClass('slick-initialized')) $el.slick('unslick')
    } catch {
      // ignore teardown errors from already-destroyed slicks
    }
    $el = null
  }

  const init = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    destroy()
    $el = $(targetRef.value)
    if (!$el.length) return
    $el.slick(typeof optionsFactory === 'function' ? optionsFactory() : optionsFactory)
  }

  onMounted(init)
  onBeforeUnmount(destroy)

  return { init, destroy }
}
