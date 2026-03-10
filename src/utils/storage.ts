/**
 * localStorage 类型安全封装
 */
export const storage = {
  /**
   * 设置 localStorage
   */
  set<T>(key: string, value: T): void {
    try {
      const serializedValue = JSON.stringify(value)
      localStorage.setItem(key, serializedValue)
    } catch (error) {
      console.error('Error saving to localStorage', error)
    }
  },

  /**
   * 获取 localStorage
   */
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage', error)
      return null
    }
  },

  /**
   * 移除 localStorage
   */
  remove(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from localStorage', error)
    }
  },

  /**
   * 清空 localStorage
   */
  clear(): void {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Error clearing localStorage', error)
    }
  },
}

/**
 * sessionStorage 类型安全封装
 */
export const sessionStorage = {
  /**
   * 设置 sessionStorage
   */
  set<T>(key: string, value: T): void {
    try {
      const serializedValue = JSON.stringify(value)
      window.sessionStorage.setItem(key, serializedValue)
    } catch (error) {
      console.error('Error saving to sessionStorage', error)
    }
  },

  /**
   * 获取 sessionStorage
   */
  get<T>(key: string): T | null {
    try {
      const item = window.sessionStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from sessionStorage', error)
      return null
    }
  },

  /**
   * 移除 sessionStorage
   */
  remove(key: string): void {
    try {
      window.sessionStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing from sessionStorage', error)
    }
  },

  /**
   * 清空 sessionStorage
   */
  clear(): void {
    try {
      window.sessionStorage.clear()
    } catch (error) {
      console.error('Error clearing sessionStorage', error)
    }
  },
}
