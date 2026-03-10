/**
 * 验证工具函数
 */

/**
 * 验证邮箱
 */
export const isEmail = (email: string): boolean => {
  const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return reg.test(email)
}

/**
 * 验证手机号（中国）
 */
export const isPhone = (phone: string): boolean => {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

/**
 * 验证 URL
 */
export const isUrl = (url: string): boolean => {
  const reg =
    /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
  return reg.test(url)
}

/**
 * 验证身份证号（中国）
 */
export const isIdCard = (idCard: string): boolean => {
  const reg =
    /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
  return reg.test(idCard)
}

/**
 * 验证密码强度（至少包含数字和字母，长度 6-20）
 */
export const isStrongPassword = (password: string): boolean => {
  const reg = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,20}$/
  return reg.test(password)
}

/**
 * 验证是否为纯数字
 */
export const isNumber = (value: string): boolean => {
  const reg = /^\d+$/
  return reg.test(value)
}

/**
 * 验证是否为整数
 */
export const isInteger = (value: string | number): boolean => {
  const reg = /^-?\d+$/
  return reg.test(String(value))
}

/**
 * 验证是否为小数
 */
export const isDecimal = (value: string | number): boolean => {
  const reg = /^-?\d+\.\d+$/
  return reg.test(String(value))
}
