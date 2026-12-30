import { onBeforeUnmount, onMounted } from 'vue'

export function useOwlCarousel(targetRef, optionsFactory) {
  let $el = null

  const init = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    $el = $(targetRef.value)
    if (!$el.length) return
    if ($el.hasClass('owl-loaded')) {
      $el.trigger('destroy.owl.carousel')
    }
    $el.owlCarousel(typeof optionsFactory === 'function' ? optionsFactory() : optionsFactory)
  }

  const destroy = () => {
    const $ = window.jQuery
    if (!$ || !$el || !$el.length) return
    try {
      $el.trigger('destroy.owl.carousel')
      $el.removeClass('owl-loaded owl-drag')
      $el.find('.owl-stage-outer').children().unwrap()
    } catch {
      // ignore teardown errors from already-destroyed carousels
    }
    $el = null
  }

  onMounted(init)
  onBeforeUnmount(destroy)

  return { init, destroy }
}
