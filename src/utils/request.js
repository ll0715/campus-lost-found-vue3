import axios from 'axios'
import { getToken, removeToken } from './token'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: '/api',
  timeout: 5000
})

// 请求拦截器
service.interceptors.request.use(config => {
  const token = getToken()
  if (token) config.headers.token = token
  return config
})

// 响应拦截器
service.interceptors.response.use(
  res => {
    return res.data
  },
  err => {
    if (err.response?.status === 401) {
      ElMessage.error('登录失效，请重新登录')
      removeToken()
      window.location.href = '/login'
    } else {
      ElMessage.error('网络请求失败')
    }
    return Promise.reject(err)
  }
)

export default service