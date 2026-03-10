<template>
  <div class="hello-world">
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
    <div class="counter-section">
      <p>{{ t('home.currentCount') }}: {{ count }}</p>
      <p>{{ t('home.doubleCount') }}: {{ doubleCount }}</p>
      <p>{{ isEven ? t('home.isEven') : t('home.isOdd') }}</p>
      <div class="button-group">
        <el-button type="primary" @click="handleIncrement">
          {{ t('home.increment') }}
        </el-button>
        <el-button @click="handleDecrement">
          {{ t('home.decrement') }}
        </el-button>
        <el-button type="danger" @click="handleReset">
          {{ t('home.reset') }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useCounter } from '@/composables/useCounter'

interface Props {
  title: string
  message?: string
}

interface Emits {
  (e: 'increment', value: number): void
  (e: 'decrement', value: number): void
}

const props = withDefaults(defineProps<Props>(), {
  message: 'This is a demo component',
})

const emit = defineEmits<Emits>()

const { t } = useI18n()
const { count, doubleCount, isEven, increment, decrement, reset } = useCounter(0)

const handleIncrement = () => {
  increment()
  emit('increment', count.value)
}

const handleDecrement = () => {
  decrement()
  emit('decrement', count.value)
}

const handleReset = () => {
  reset()
}
</script>

<style scoped lang="scss">
.hello-world {
  padding: 20px;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);

  h2 {
    color: #409eff;
    margin-bottom: 16px;
  }

  p {
    margin-bottom: 12px;
    color: #606266;
  }

  .counter-section {
    margin-top: 20px;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 4px;

    .button-group {
      margin-top: 16px;
      display: flex;
      gap: 12px;
    }
  }
}
</style>
