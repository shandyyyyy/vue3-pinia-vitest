<template>
  <div class="home-page">
    <div class="page-header">
      <h1>{{ t('home.title') }}</h1>
      <p class="description">{{ t('home.description') }}</p>
    </div>

    <div class="content">
      <HelloWorld
        :title="t('home.counter')"
        :message="t('home.description')"
        @increment="onIncrement"
        @decrement="onDecrement"
      />

      <div class="info-cards">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <span>技术栈</span>
            </div>
          </template>
          <ul>
            <li>Vue 3.4+</li>
            <li>TypeScript 5.3+</li>
            <li>Vite 5.0+</li>
            <li>Pinia 2.1+</li>
            <li>Vue Router 4.2+</li>
            <li>Element Plus 2.5+</li>
            <li>Axios 1.6+</li>
            <li>Vitest 1.2+</li>
          </ul>
        </el-card>

        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <span>特性</span>
            </div>
          </template>
          <ul>
            <li>✅ TypeScript 严格模式</li>
            <li>✅ Composition API</li>
            <li>✅ 自动导入组件和 API</li>
            <li>✅ ESLint + Prettier</li>
            <li>✅ 国际化 i18n</li>
            <li>✅ Mock 数据</li>
            <li>✅ 单元测试</li>
            <li>✅ 路由守卫</li>
          </ul>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import HelloWorld from '@/components/HelloWorld/index.vue'
import { ElMessage } from 'element-plus'

const { t } = useI18n()

const onIncrement = (value: number) => {
  console.log('Increment:', value)
}

const onDecrement = (value: number) => {
  console.log('Decrement:', value)
}
</script>

<style scoped lang="scss">
.home-page {
  .page-header {
    text-align: center;
    margin-bottom: 40px;

    h1 {
      font-size: 32px;
      color: #303133;
      margin-bottom: 16px;
    }

    .description {
      font-size: 16px;
      color: #909399;
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 30px;
  }

  .info-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;

    .info-card {
      .card-header {
        font-weight: 600;
        color: #303133;
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
          padding: 8px 0;
          color: #606266;
          border-bottom: 1px solid #f0f0f0;

          &:last-child {
            border-bottom: none;
          }
        }
      }
    }
  }
}
</style>
