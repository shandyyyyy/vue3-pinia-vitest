import request from '../request'
import type { LoginParams, LoginResponse, UserListParams } from '../types/user'
import type { UserInfo } from '@/types/global'

/**
 * 用户登录
 */
export const login = (data: LoginParams) => {
  return request<LoginResponse>({
    url: '/user/login',
    method: 'post',
    data,
  })
}

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
  return request<UserInfo>({
    url: '/user/info',
    method: 'get',
  })
}

/**
 * 用户登出
 */
export const logout = () => {
  return request({
    url: '/user/logout',
    method: 'post',
  })
}

/**
 * 获取用户列表
 */
export const getUserList = (params: UserListParams) => {
  return request({
    url: '/user/list',
    method: 'get',
    params,
  })
}
