import request from '../utils/request'

export function addLostApi(data) {
  return request({
    url: '/lost/add',
    method: 'post',
    data
  })
}

export function getLostPageApi(pageNum, pageSize) {
  return request({
    url: `/lost/page?pageNum=${pageNum}&pageSize=${pageSize}`,
    method: 'get'
  })
}

export function searchLostApi(params) {
  const { pageNum = 1, pageSize = 10, title, lostLocation, contact, category } = params
  let url = `/lost/search?pageNum=${pageNum}&pageSize=${pageSize}`
  if (title) url += `&title=${title}`
  if (lostLocation) url += `&lostLocation=${lostLocation}`
  if (contact) url += `&contact=${contact}`
  if (category) url += `&category=${category}`
  return request({ url, method: 'get' })
}

export function delLostApi(id) {
  return request({
    url: `/lost/del/${id}`,
    method: 'delete'
  })
}

export function updateLostApi(data) {
  return request({
    url: '/lost/update',
    method: 'put',
    data
  })
}

export function getLostDetailApi(id) {
  return request({
    url: `/lost/${id}`,
    method: 'get'
  })
}

export function uploadFileApi(file) {
  const formData = new FormData()
  formData.append('file', file)
  return request({
    url: '/file/upload',
    method: 'post',
    data: formData
  })
}
