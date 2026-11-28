import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { register } from '@/api/auth'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'

export function useRegisterLogic() {
  const { root, form, text, onNodeClick } = useArdot()
  const router = useRouter()
  const userStore = useUserStore()
  form.username = ''
  form.nickname = ''
  form.password = ''
  form.confirmPassword = ''

  async function submit() {
    if (!form.username || !form.nickname || !form.password) {
      ElMessage.warning('请完整填写注册信息')
      return
    }
    if (form.password !== form.confirmPassword) {
      ElMessage.warning('两次密码不一致')
      return
    }
    try {
      const data = await register({
        username: form.username,
        nickname: form.nickname,
        password: form.password,
        confirmPassword: form.confirmPassword,
      })
      userStore.setLogin(data)
      ElMessage.success('注册成功')
      router.push('/')
    } catch (error) {
      ElMessage.error('注册失败，请稍后重试')
    }
  }

  function mount(el) {
    root.value = el
    onNodeClick('2:278', submit)
    onNodeClick('2:282', () => router.push('/login'))
  }

  return { form, text, mount }
}
