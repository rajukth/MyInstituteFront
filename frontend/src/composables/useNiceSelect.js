import { onBeforeUnmount, onMounted } from 'vue'

export function useNiceSelect(targetRef) {
  const destroy = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    const $el = $(targetRef.value)
    if ($el.hasClass('nice-select') && typeof $el.niceSelect === 'function') {
      try {
        $el.niceSelect('destroy')
      } catch {
        // ignore
      }
    }
  }

  const init = () => {
    const $ = window.jQuery
    if (!$ || !targetRef.value) return
    const $el = $(targetRef.value).find('select').addBack('select')
    if (!$el.length || typeof $el.niceSelect !== 'function') return
    if ($el.next('.nice-select').length) return
    $el.niceSelect()
  }

  onMounted(init)
  onBeforeUnmount(destroy)

  return { init, destroy }
}
