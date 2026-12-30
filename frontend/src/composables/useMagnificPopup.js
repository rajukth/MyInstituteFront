import { onBeforeUnmount, onMounted } from 'vue'

export function useMagnificPopup(targetRef, optionsFactory, selector) {
  let $el = null

  const init = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    $el = selector ? $(targetRef.value).find(selector) : $(targetRef.value)
    if (!$el.length || typeof $el.magnificPopup !== 'function') return
    $el.magnificPopup(typeof optionsFactory === 'function' ? optionsFactory() : optionsFactory)
  }

  const destroy = () => {
    const $ = window.jQuery
    if (!$ || !$el || !$el.length) return
    try {
      $el.off('click.magnificPopup')
    } catch {
      // ignore
    }
    $el = null
  }

  onMounted(init)
  onBeforeUnmount(destroy)

  return { init, destroy }
}
