import request from '../utils/request'

export function addFoundApi(data) {
  return request({
    url: '/found/add',
    method: 'post',
    data
  })
}

export function getFoundPageApi(pageNum, pageSize) {
  return request({
    url: `/found/page?pageNum=${pageNum}&pageSize=${pageSize}`,
    method: 'get'
  })
}

export function searchFoundApi(params) {
  const { pageNum = 1, pageSize = 10, title, foundLocation, contact, category } = params
  let url = `/found/search?pageNum=${pageNum}&pageSize=${pageSize}`
  if (title) url += `&title=${title}`
  if (foundLocation) url += `&foundLocation=${foundLocation}`
  if (contact) url += `&contact=${contact}`
  if (category) url += `&category=${category}`
  return request({ url, method: 'get' })
}

export function delFoundApi(id) {
  return request({
    url: `/found/del/${id}`,
    method: 'delete'
  })
}

export function updateFoundApi(data) {
  return request({
    url: '/found/update',
    method: 'put',
    data
  })
}

export function getFoundDetailApi(id) {
  return request({
    url: `/found/${id}`,
    method: 'get'
  })
}
