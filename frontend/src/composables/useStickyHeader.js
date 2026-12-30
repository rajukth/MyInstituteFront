import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useStickyHeader() {
  const isSticky = ref(false)

  const onScroll = () => {
    isSticky.value = (window.scrollY || window.pageYOffset || 0) > 50
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { isSticky }
}
