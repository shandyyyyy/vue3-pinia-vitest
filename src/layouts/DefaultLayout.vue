<template>
  <div class="default-layout">
    <header class="layout-header">
      <div class="header-content">
        <h1 class="logo">{{ title }}</h1>
        <nav class="nav">
          <router-link to="/" class="nav-link">{{ t('nav.home') }}</router-link>
          <router-link to="/about" class="nav-link">{{ t('nav.about') }}</router-link>
        </nav>
        <div class="actions">
          <el-switch
            v-model="isDark"
            inline-prompt
            active-text="🌙"
            inactive-text="☀️"
            @change="toggleTheme"
          />
          <el-button text @click="toggleLanguage">
            {{ appStore.language === 'zh-CN' ? 'EN' : '中文' }}
          </el-button>
        </div>
      </div>
    </header>
    <main class="layout-main">
      <router-view />
    </main>
    <footer class="layout-footer">
      <p>&copy; 2024 Vue3 Best Practice. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/modules/app'

const { t, locale } = useI18n()
const appStore = useAppStore()

const title = import.meta.env.VITE_APP_TITLE
const isDark = ref(appStore.theme === 'dark')

const toggleTheme = () => {
  const newTheme = isDark.value ? 'dark' : 'light'
  appStore.setTheme(newTheme)
}

const toggleLanguage = () => {
  const newLang = appStore.language === 'zh-CN' ? 'en-US' : 'zh-CN'
  appStore.setLanguage(newLang)
  locale.value = newLang
}
</script>

<style scoped lang="scss">
.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  background: #409eff;
  color: white;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .header-content {
    max-width: 1200px;
    margin: 0 auto;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logo {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }

  .nav {
    display: flex;
    gap: 20px;

    .nav-link {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 4px;
      transition: background 0.3s;

      &:hover,
      &.router-link-active {
        background: rgba(255, 255, 255, 0.2);
      }
    }
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }
}

.layout-main {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
}

.layout-footer {
  background: #f5f5f5;
  text-align: center;
  padding: 20px;
  color: #666;
}
</style>
