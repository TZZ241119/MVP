import axios from 'axios'
import { ElMessage } from 'element-plus'
import { ErrorCode } from '../types'
import { hideLoading, showLoading } from '../utils/loading'
import { useUserStore } from '../stores/user'

const pending = new Map()

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

function removePending(key) {
  if (key && pending.has(key)) {
    pending.get(key).abort()
    pending.delete(key)
  }
}

request.interceptors.request.use((config) => {
  const store = useUserStore()
  if (store.token) {
    config.headers.Authorization = `Bearer ${store.token}`
  }

  if (config.method === 'get' && config.cancelDuplicate !== false) {
    const key = `${config.method}:${config.url}:${JSON.stringify(config.params || {})}`
    removePending(key)
    const controller = new AbortController()
    pending.set(key, controller)
    config.signal = controller.signal
    config.__pendingKey = key
  }

  showLoading()
  return config
})

request.interceptors.response.use(
  (response) => {
    hideLoading()
    const key = response.config.__pendingKey
    if (key) pending.delete(key)

    const result = response.data
    if (!result || typeof result !== 'object') {
      ElMessage.error('接口返回格式异常')
      return Promise.reject(result)
    }

    if (result.code === ErrorCode.SUCCESS) {
      return result.data
    }

    ElMessage.error(result.message || '请求失败')

    if ([ErrorCode.UNAUTHORIZED, ErrorCode.TOKEN_EXPIRED, ErrorCode.TOKEN_INVALID].includes(result.code)) {
      const store = useUserStore()
      store.logout()
      if (import.meta.env.VITE_AUTH_GUARD === 'true') {
        import('../router').then(({ default: router }) => router.push('/login'))
      }
    }

    return Promise.reject(result)
  },
  (error) => {
    hideLoading()
    if (error.config?.__pendingKey) pending.delete(error.config.__pendingKey)
    if (axios.isCancel(error)) return new Promise(() => {})

    const status = error.response?.status
    if (status === 401) {
      ElMessage.error('登录已失效，请重新登录')
      useUserStore().logout()
    } else if (status === 404) {
      ElMessage.error('请求的资源不存在')
    } else {
      ElMessage.error(error.response?.data?.message || error.message || '网络异常')
    }
    return Promise.reject(error)
  },
)

export default request
