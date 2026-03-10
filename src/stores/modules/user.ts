import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInfo } from '@/types/global'
import { login, getUserInfo, logout } from '@/api/modules/user'
import type { LoginParams } from '@/api/types/user'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref<string>(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)

  // 设置 token
  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  // 设置用户信息
  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info
  }

  // 登录
  const userLogin = async (loginParams: LoginParams) => {
    try {
      const data = await login(loginParams)
      setToken(data.token)
      setUserInfo(data.userInfo)
      return data
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 获取用户信息
  const fetchUserInfo = async () => {
    try {
      const data = await getUserInfo()
      setUserInfo(data)
      return data
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 退出登录
  const userLogout = async () => {
    try {
      await logout()
      token.value = ''
      userInfo.value = null
      localStorage.removeItem('token')
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 清除用户信息
  const clearUserInfo = () => {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    userLogin,
    fetchUserInfo,
    userLogout,
    clearUserInfo,
  }
})
