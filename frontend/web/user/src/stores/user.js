import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: '',
    refreshToken: '',
    userInfo: null,
  }),
  getters: {
    isLogged: (state) => Boolean(state.token),
    nickname: (state) => state.userInfo?.nickname || '林同学',
  },
  actions: {
    setLogin(payload = {}) {
      this.token = payload.accessToken || ''
      this.refreshToken = payload.refreshToken || ''
      this.userInfo = payload.user || null
    },
    setToken(token) {
      this.token = token
    },
    logout() {
      this.token = ''
      this.refreshToken = ''
      this.userInfo = null
    },
    async fetchInfo() {
      const { default: request } = await import('../api/request')
      this.userInfo = await request.get('/user/info')
      return this.userInfo
    },
  },
  persist: true,
})
