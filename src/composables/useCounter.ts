import { ref, computed } from 'vue'

/**
 * 计数器 Composable 示例
 * 展示 Vue 3 Composition API 最佳实践
 */
export const useCounter = (initialValue = 0) => {
  // 状态
  const count = ref(initialValue)

  // 计算属性
  const doubleCount = computed(() => count.value * 2)
  const isEven = computed(() => count.value % 2 === 0)

  // 方法
  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  const reset = () => {
    count.value = initialValue
  }

  const setCount = (value: number) => {
    count.value = value
  }

  return {
    // 状态
    count,
    // 计算属性
    doubleCount,
    isEven,
    // 方法
    increment,
    decrement,
    reset,
    setCount,
  }
}
