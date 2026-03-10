import { describe, it, expect, beforeEach } from 'vitest'
import { storage, sessionStorage } from '../storage'

describe('Storage Utils', () => {
  beforeEach(() => {
    localStorage.clear()
    window.sessionStorage.clear()
  })

  describe('localStorage', () => {
    it('sets and gets string value', () => {
      storage.set('test', 'value')
      expect(storage.get('test')).toBe('value')
    })

    it('sets and gets object value', () => {
      const obj = { name: 'test', age: 20 }
      storage.set('user', obj)
      expect(storage.get('user')).toEqual(obj)
    })

    it('sets and gets array value', () => {
      const arr = [1, 2, 3, 4, 5]
      storage.set('numbers', arr)
      expect(storage.get('numbers')).toEqual(arr)
    })

    it('returns null for non-existent key', () => {
      expect(storage.get('non-existent')).toBeNull()
    })

    it('removes item correctly', () => {
      storage.set('test', 'value')
      storage.remove('test')
      expect(storage.get('test')).toBeNull()
    })

    it('clears all items', () => {
      storage.set('key1', 'value1')
      storage.set('key2', 'value2')
      storage.clear()
      expect(storage.get('key1')).toBeNull()
      expect(storage.get('key2')).toBeNull()
    })
  })

  describe('sessionStorage', () => {
    it('sets and gets string value', () => {
      sessionStorage.set('test', 'value')
      expect(sessionStorage.get('test')).toBe('value')
    })

    it('sets and gets object value', () => {
      const obj = { name: 'test', age: 20 }
      sessionStorage.set('user', obj)
      expect(sessionStorage.get('user')).toEqual(obj)
    })

    it('returns null for non-existent key', () => {
      expect(sessionStorage.get('non-existent')).toBeNull()
    })

    it('removes item correctly', () => {
      sessionStorage.set('test', 'value')
      sessionStorage.remove('test')
      expect(sessionStorage.get('test')).toBeNull()
    })

    it('clears all items', () => {
      sessionStorage.set('key1', 'value1')
      sessionStorage.set('key2', 'value2')
      sessionStorage.clear()
      expect(sessionStorage.get('key1')).toBeNull()
      expect(sessionStorage.get('key2')).toBeNull()
    })
  })
})
