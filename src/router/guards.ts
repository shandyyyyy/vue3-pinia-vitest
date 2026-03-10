import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/modules/user'

/**
 * 设置路由守卫
 */
export const setupRouterGuards = (router: Router) => {
  // 全局前置守卫
  router.beforeEach((to, from, next) => {
    const userStore = useUserStore()

    // 设置页面标题
    if (to.meta.title) {
      document.title = `${to.meta.title} - ${import.meta.env.VITE_APP_TITLE}`
    }

    // 权限验证
    if (to.meta.requiresAuth) {
      if (!userStore.token) {
        // 需要登录但未登录，跳转到登录页
        next({
          path: '/login',
          query: { redirect: to.fullPath },
        })
      } else {
        next()
      }
    } else {
      next()
    }
  })

  // 全局后置守卫
  router.afterEach(() => {
    // 可以在这里添加页面加载完成后的逻辑
  })
}
