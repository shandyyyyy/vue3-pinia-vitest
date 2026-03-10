import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Language = 'zh-CN' | 'en-US'
export type Theme = 'light' | 'dark'

export const useAppStore = defineStore('app', () => {
  // 状态
  const language = ref<Language>(
    (localStorage.getItem('language') as Language) || 'zh-CN'
  )
  const theme = ref<Theme>((localStorage.getItem('theme') as Theme) || 'light')
  const sidebarCollapsed = ref<boolean>(false)

  // 设置语言
  const setLanguage = (lang: Language) => {
    language.value = lang
    localStorage.setItem('language', lang)
  }

  // 设置主题
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
    // 可以在这里添加主题切换逻辑
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  // 切换侧边栏
  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return {
    language,
    theme,
    sidebarCollapsed,
    setLanguage,
    setTheme,
    toggleSidebar,
  }
})
