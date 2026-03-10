import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Home from '../index.vue'
import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  messages: {
    'zh-CN': {
      home: {
        title: '欢迎使用 Vue 3 最佳实践',
        description: '这是一个基于 Vue 3 + TypeScript + Vite 的企业级项目模板',
        counter: '计数器',
      },
    },
  },
})

describe('Home', () => {
  it('renders page title', () => {
    const wrapper = mount(Home, {
      global: {
        plugins: [i18n],
        stubs: {
          HelloWorld: true,
          ElCard: true,
        },
      },
    })

    expect(wrapper.text()).toContain('欢迎使用 Vue 3 最佳实践')
  })

  it('renders HelloWorld component', () => {
    const wrapper = mount(Home, {
      global: {
        plugins: [i18n],
        stubs: {
          HelloWorld: {
            template: '<div class="hello-world-stub">HelloWorld Stub</div>',
          },
          ElCard: true,
        },
      },
    })

    expect(wrapper.find('.hello-world-stub').exists()).toBe(true)
  })
})
