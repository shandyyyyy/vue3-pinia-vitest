# Vue3 Best Practice

一个基于 Vue 3 + TypeScript + Vite 的企业级项目模板，遵循 Vue 3 最佳实践。

## 技术栈

- **核心框架**: Vue 3.4+ (Composition API)
- **开发语言**: TypeScript 5.3+
- **构建工具**: Vite 5.0+
- **状态管理**: Pinia 2.1+
- **路由管理**: Vue Router 4.2+
- **UI 组件库**: Element Plus 2.5+
- **HTTP 请求**: Axios 1.6+
- **国际化**: Vue I18n 9.9+
- **代码规范**: ESLint 8+ + Prettier 3+
- **单元测试**: Vitest 1.2+ + Vue Test Utils 2.4+
- **CSS 预处理器**: Sass 1.70+
- **Mock 数据**: vite-plugin-mock 3.0+

## 特性

✅ **TypeScript 严格模式** - 完整的类型定义，提供更好的开发体验
✅ **Composition API** - 使用 `<script setup>` 语法
✅ **自动导入** - 自动导入 Vue API、组件和 Element Plus
✅ **代码规范** - ESLint + Prettier 统一代码风格
✅ **国际化** - 中英文切换支持
✅ **Mock 数据** - 开发环境接口模拟
✅ **单元测试** - Vitest + Vue Test Utils
✅ **路由守卫** - 权限验证和页面标题设置
✅ **状态持久化** - Token 等关键状态持久化
✅ **响应式布局** - 适配不同屏幕尺寸

## 项目结构

```
vue3-best-practice/
├── .vscode/                # VSCode 配置
├── mock/                   # Mock 数据
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口管理
│   │   ├── types/         # API 类型定义
│   │   ├── request.ts     # Axios 封装
│   │   └── modules/       # 按模块组织的 API
│   ├── assets/            # 资源文件
│   │   └── styles/        # 样式文件
│   ├── components/        # 公共组件
│   ├── composables/       # 组合式函数
│   ├── directives/        # 自定义指令
│   ├── layouts/           # 布局组件
│   ├── locales/           # 国际化文件
│   ├── router/            # 路由配置
│   │   ├── index.ts       # 路由实例
│   │   ├── routes.ts      # 路由表
│   │   └── guards.ts      # 路由守卫
│   ├── stores/            # Pinia 状态管理
│   │   ├── index.ts       # Pinia 实例
│   │   └── modules/       # 按模块组织的 store
│   ├── types/             # 全局类型定义
│   ├── utils/             # 工具函数
│   ├── views/             # 页面组件
│   ├── App.vue           # 根组件
│   └── main.ts           # 应用入口
├── tests/                 # 测试配置
├── .env.development       # 开发环境变量
├── .env.production        # 生产环境变量
├── .eslintrc.cjs         # ESLint 配置
├── .prettierrc.json      # Prettier 配置
├── package.json          # 项目依赖
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── vitest.config.ts      # Vitest 配置
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0 (或 pnpm/yarn)

### 安装依赖

```bash
npm install
```

### 开发

```bash
npm run dev
```

访问 http://localhost:5173

### 构建

```bash
# 生产构建
npm run build

# 预览生产构建
npm run preview
```

### 测试

```bash
# 运行单元测试
npm run test

# 运行测试 UI
npm run test:ui
```

### 代码规范

```bash
# 检查代码规范
npm run lint

# 修复代码规范问题
npm run lint:fix

# 格式化代码
npm run format
```

## 核心功能说明

### 1. API 管理

使用 Axios 进行 HTTP 请求，统一封装了请求和响应拦截器：

```typescript
// src/api/modules/user.ts
import request from '@/api/request'

export const getUser = () => {
  return request({
    url: '/user/info',
    method: 'get',
  })
}
```

### 2. 状态管理

使用 Pinia，采用 Composition API 风格：

```typescript
// src/stores/modules/user.ts
export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const setToken = (newToken: string) => {
    token.value = newToken
  }
  return { token, setToken }
})
```

### 3. 路由配置

支持懒加载和路由守卫：

```typescript
// src/router/routes.ts
{
  path: '/home',
  component: () => import('@/views/Home/index.vue'),
  meta: {
    title: '首页',
    requiresAuth: true,
  },
}
```

### 4. Composables

可复用的组合式函数：

```typescript
// src/composables/useCounter.ts
export const useCounter = (initialValue = 0) => {
  const count = ref(initialValue)
  const increment = () => count.value++
  return { count, increment }
}
```

### 5. 国际化

支持多语言切换：

```typescript
// 使用
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
t('home.title')
```

### 6. Mock 数据

开发环境自动启用 Mock：

```typescript
// mock/user.ts
export default [
  {
    url: '/api/user/login',
    method: 'post',
    response: ({ body }) => {
      return { code: 200, data: { token: 'xxx' } }
    },
  },
]
```

## 最佳实践

### TypeScript

- 使用严格模式
- 为所有函数、组件 props 定义类型
- 使用 interface 定义对象结构

### 组件开发

- 使用 `<script setup>` 语法
- Props 使用 TypeScript 接口定义
- 事件使用 TypeScript 类型定义
- 组件和测试放在同一目录

### 代码组织

- 按功能模块组织代码
- 单一职责原则
- 保持文件简洁（< 300 行）

### 性能优化

- 路由懒加载
- 组件按需引入
- 使用 computed 缓存计算结果
- 合理使用 v-memo 和 v-once

## 浏览器支持

- Chrome >= 90
- Firefox >= 90
- Safari >= 14
- Edge >= 90

## License

MIT
