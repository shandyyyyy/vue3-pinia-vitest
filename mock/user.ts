import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/user/login',
    method: 'post',
    response: ({ body }: any) => {
      const { username, password } = body
      if (username === 'admin' && password === '123456') {
        return {
          code: 200,
          message: '登录成功',
          data: {
            token: 'mock-token-' + Date.now(),
            userInfo: {
              id: 1,
              username: 'admin',
              nickname: '管理员',
              email: 'admin@example.com',
              avatar: 'https://avatars.githubusercontent.com/u/1?v=4',
              role: 'admin',
            },
          },
        }
      } else {
        return {
          code: 401,
          message: '用户名或密码错误',
          data: null,
        }
      }
    },
  },
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: {
          id: 1,
          username: 'admin',
          nickname: '管理员',
          email: 'admin@example.com',
          avatar: 'https://avatars.githubusercontent.com/u/1?v=4',
          role: 'admin',
        },
      }
    },
  },
  {
    url: '/api/user/logout',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '退出成功',
        data: null,
      }
    },
  },
  {
    url: '/api/user/list',
    method: 'get',
    response: ({ query }: any) => {
      const { page = 1, pageSize = 10 } = query
      const list = Array.from({ length: pageSize }, (_, index) => ({
        id: (page - 1) * pageSize + index + 1,
        username: `user${(page - 1) * pageSize + index + 1}`,
        nickname: `用户${(page - 1) * pageSize + index + 1}`,
        email: `user${(page - 1) * pageSize + index + 1}@example.com`,
        role: index % 2 === 0 ? 'admin' : 'user',
      }))

      return {
        code: 200,
        message: '获取成功',
        data: {
          list,
          total: 100,
          page: Number(page),
          pageSize: Number(pageSize),
        },
      }
    },
  },
] as MockMethod[]
