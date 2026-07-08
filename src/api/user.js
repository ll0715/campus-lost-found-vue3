import request from '../utils/request'

// 登录
export function loginApi(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}

// 用户分页
export function getUserPageApi(pageNum, pageSize) {
  return request({
    url: `/user/page?pageNum=${pageNum}&pageSize=${pageSize}`,
    method: 'get'
  })
}

// 删除用户
export function delUserApi(id) {
  return request({
    url: `/user/del/${id}`,
    method: 'delete'
  })
}

// 新增用户
export function addUserApi(data) {
  return request({
    url: '/user/add',
    method: 'post',
    data
  })
}

// 注册
export function registerApi(data) {
  return request({
    url: '/user/register',
    method: 'post',
    data
  })
}

// 上传文件
export function uploadApi(formData) {
  return request({
    url: '/file/upload',
    method: 'post',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
