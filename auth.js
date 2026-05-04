import { defineStore } from 'pinia'
import { loginUser } from '../api/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token'),
    user: null
  }),
  actions: {
    async login(data) {
      const res = await loginUser(data)
      this.token = res.data.token
      localStorage.setItem('token', this.token)
      this.user = data.username
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    }
  }
})