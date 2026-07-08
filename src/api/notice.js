import request from '../utils/request'

export function addNoticeApi(data) {
  return request({
    url: '/notice/add',
    method: 'post',
    data
  })
}

export function getNoticePageApi(pageNum, pageSize) {
  return request({
    url: `/notice/page?pageNum=${pageNum}&pageSize=${pageSize}`,
    method: 'get'
  })
}

export function delNoticeApi(id) {
  return request({
    url: `/notice/del/${id}`,
    method: 'delete'
  })
}