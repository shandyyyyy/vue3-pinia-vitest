import type { App } from 'vue'

/**
 * 自定义指令：点击外部区域
 * 使用方式：v-click-outside="handler"
 */
const clickOutside = {
  mounted(el: HTMLElement, binding: any) {
    el.clickOutsideEvent = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el: HTMLElement) {
    document.removeEventListener('click', el.clickOutsideEvent)
  },
}

/**
 * 自定义指令：防抖
 * 使用方式：v-debounce:500="handler"
 */
const debounce = {
  mounted(el: HTMLElement, binding: any) {
    const delay = parseInt(binding.arg || '300')
    let timer: ReturnType<typeof setTimeout> | null = null

    el.addEventListener('click', () => {
      if (timer) {
        clearTimeout(timer)
      }
      timer = setTimeout(() => {
        binding.value()
      }, delay)
    })
  },
}

/**
 * 注册全局指令
 */
export const setupDirectives = (app: App) => {
  app.directive('click-outside', clickOutside)
  app.directive('debounce', debounce)
}
