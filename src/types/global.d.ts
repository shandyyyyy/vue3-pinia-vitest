/**
 * 全局类型定义
 */

// 通用响应接口
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 分页参数
export interface PaginationParams {
  page: number
  pageSize: number
}

// 分页响应
export interface PaginationResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 用户信息
export interface UserInfo {
  id: number
  username: string
  nickname: string
  email: string
  avatar?: string
  role: string
}

// 路由 Meta 信息
export interface RouteMeta {
  title?: string
  requiresAuth?: boolean
  icon?: string
  hidden?: boolean
}
