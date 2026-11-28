import { ElLoading } from 'element-plus'

let count = 0
let instance = null

export function showLoading() {
  count += 1
  if (count === 1) {
    instance = ElLoading.service({
      fullscreen: true,
      text: '加载中...',
      background: 'rgba(255,255,255,0.65)',
    })
  }
}

export function hideLoading() {
  count = Math.max(0, count - 1)
  if (count === 0) {
    instance?.close()
    instance = null
  }
}
