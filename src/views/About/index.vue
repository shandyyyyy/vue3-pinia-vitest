<template>
  <div class="about-page">
    <div class="page-header">
      <h1>{{ t('about.title') }}</h1>
      <p>{{ t('about.description') }}</p>
    </div>

    <el-card>
      <template #header>
        <div class="card-header">
          <span>项目信息</span>
        </div>
      </template>
      <div class="project-info">
        <div class="info-item">
          <span class="label">项目名称：</span>
          <span class="value">Vue3 Best Practice</span>
        </div>
        <div class="info-item">
          <span class="label">版本：</span>
          <span class="value">1.0.0</span>
        </div>
        <div class="info-item">
          <span class="label">描述：</span>
          <span class="value">基于 Vue 3 + TypeScript + Vite 的企业级项目模板</span>
        </div>
        <div class="info-item">
          <span class="label">作者：</span>
          <span class="value">Your Name</span>
        </div>
      </div>
    </el-card>

    <el-card style="margin-top: 20px">
      <template #header>
        <div class="card-header">
          <span>目录结构</span>
        </div>
      </template>
      <pre class="directory-tree">
src/
├── api/                  # API 接口
├── assets/               # 静态资源
├── components/           # 公共组件
├── composables/          # 组合式函数
├── directives/           # 自定义指令
├── layouts/              # 布局组件
├── locales/              # 国际化
├── router/               # 路由配置
├── stores/               # 状态管理
├── types/                # 类型定义
├── utils/                # 工具函数
└── views/                # 页面组件
      </pre>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped lang="scss">
.about-page {
  .page-header {
    text-align: center;
    margin-bottom: 40px;

    h1 {
      font-size: 32px;
      color: #303133;
      margin-bottom: 16px;
    }

    p {
      font-size: 16px;
      color: #909399;
    }
  }

  .card-header {
    font-weight: 600;
    color: #303133;
  }

  .project-info {
    .info-item {
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .label {
        font-weight: 600;
        color: #606266;
        margin-right: 12px;
      }

      .value {
        color: #303133;
      }
    }
  }

  .directory-tree {
    background: #f5f7fa;
    padding: 16px;
    border-radius: 4px;
    color: #606266;
    overflow-x: auto;
  }
}
</style>
