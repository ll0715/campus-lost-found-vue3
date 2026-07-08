import { defineStore } from 'pinia'
import { removeToken, setToken, getToken } from '../utils/token'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: JSON.parse(localStorage.getItem('lost_found_user') || 'null'),
    token: getToken() || ''
  }),
  actions: {
    setUser(data) {
      this.userInfo = data.user
      setToken(data.token)
      this.token = data.token
      localStorage.setItem('lost_found_user', JSON.stringify(data.user))
    },
    logout() {
      this.userInfo = null
      this.token = ''
      removeToken()
      localStorage.removeItem('lost_found_user')
    }
  }
})
