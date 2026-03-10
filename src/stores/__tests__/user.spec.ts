import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../modules/user'

// Mock API
vi.mock('@/api/modules/user', () => ({
  login: vi.fn(() =>
    Promise.resolve({
      token: 'test-token',
      userInfo: {
        id: 1,
        username: 'test',
        nickname: 'Test User',
        email: '<EMAIL_ADDRESS>',
        role: 'admin',
      },
    })
  ),
  getUserInfo: vi.fn(() =>
    Promise.resolve({
      id: 1,
      username: 'test',
      nickname: 'Test User',
      email: '<EMAIL_ADDRESS>',
      role: 'admin',
    })
  ),
  logout: vi.fn(() => Promise.resolve()),
}))

describe('User Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('initializes with empty state', () => {
    const userStore = useUserStore()
    expect(userStore.token).toBe('')
    expect(userStore.userInfo).toBeNull()
  })

  it('sets token correctly', () => {
    const userStore = useUserStore()
    userStore.setToken('new-token')
    expect(userStore.token).toBe('new-token')
    expect(localStorage.getItem('token')).toBe('new-token')
  })

  it('sets user info correctly', () => {
    const userStore = useUserStore()
    const userInfo = {
      id: 1,
      username: 'test',
      nickname: 'Test User',
      email: '<EMAIL_ADDRESS>',
      role: 'admin',
    }
    userStore.setUserInfo(userInfo)
    expect(userStore.userInfo).toEqual(userInfo)
  })

  it('clears user info correctly', () => {
    const userStore = useUserStore()
    userStore.setToken('test-token')
    userStore.setUserInfo({
      id: 1,
      username: 'test',
      nickname: 'Test User',
      email: '<EMAIL_ADDRESS>',
      role: 'admin',
    })

    userStore.clearUserInfo()
    expect(userStore.token).toBe('')
    expect(userStore.userInfo).toBeNull()
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('logs in successfully', async () => {
    const userStore = useUserStore()
    const result = await userStore.userLogin({
      username: 'test',
      password: 'password',
    })

    expect(result.token).toBe('test-token')
    expect(userStore.token).toBe('test-token')
    expect(userStore.userInfo).toBeTruthy()
  })

  it('fetches user info successfully', async () => {
    const userStore = useUserStore()
    const result = await userStore.fetchUserInfo()

    expect(result.username).toBe('test')
    expect(userStore.userInfo).toBeTruthy()
  })

  it('logs out successfully', async () => {
    const userStore = useUserStore()
    userStore.setToken('test-token')

    await userStore.userLogout()

    expect(userStore.token).toBe('')
    expect(userStore.userInfo).toBeNull()
  })
})
