import { ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { login } from '@/api/auth'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'

export function useLoginLogic() {
  const { root, form, text, onNodeClick } = useArdot()
  const router = useRouter()
  const route = useRoute()
  const userStore = useUserStore()
  form.username = ''
  form.password = ''

  async function submit() {
    if (!form.username || !form.password) {
      ElMessage.warning('请输入学号和密码')
      return
    }
    try {
      const data = await login({ username: form.username, password: form.password })
      userStore.setLogin(data)
      ElMessage.success('登录成功')
      router.push(route.query.redirect || '/')
    } catch (error) {
      ElMessage.error('登录失败，请检查账号密码')
    }
  }

  function mount(el) {
    root.value = el
    onNodeClick('2:194', submit)
    onNodeClick('2:198', () => router.push('/register'))
  }

  return { form, text, mount }
}
