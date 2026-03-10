import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import HelloWorld from '../index.vue'
import { createI18n } from 'vue-i18n'

// 创建 i18n 实例用于测试
const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  messages: {
    'zh-CN': {
      home: {
        currentCount: '当前计数',
        doubleCount: '双倍计数',
        isEven: '是偶数',
        isOdd: '是奇数',
        increment: '增加',
        decrement: '减少',
        reset: '重置',
      },
    },
  },
})

describe('HelloWorld', () => {
  it('renders properly', () => {
    const wrapper = mount(HelloWorld, {
      props: {
        title: 'Test Title',
        message: 'Test Message',
      },
      global: {
        plugins: [i18n],
      },
    })

    expect(wrapper.text()).toContain('Test Title')
    expect(wrapper.text()).toContain('Test Message')
  })

  it('emits increment event when increment button is clicked', async () => {
    const wrapper = mount(HelloWorld, {
      props: {
        title: 'Test',
      },
      global: {
        plugins: [i18n],
      },
    })

    const incrementButton = wrapper.findAll('button')[0]
    await incrementButton.trigger('click')

    expect(wrapper.emitted('increment')).toBeTruthy()
    expect(wrapper.emitted('increment')?.[0]).toEqual([1])
  })

  it('emits decrement event when decrement button is clicked', async () => {
    const wrapper = mount(HelloWorld, {
      props: {
        title: 'Test',
      },
      global: {
        plugins: [i18n],
      },
    })

    const decrementButton = wrapper.findAll('button')[1]
    await decrementButton.trigger('click')

    expect(wrapper.emitted('decrement')).toBeTruthy()
    expect(wrapper.emitted('decrement')?.[0]).toEqual([-1])
  })
})
