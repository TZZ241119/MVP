import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { getCategories } from '@/api/category'
import { createProduct } from '@/api/product'
import { uploadFile } from '@/api/upload'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'

export function usePublishLogic() {
  const { root, form, text, onNodeClick } = useArdot()
  const router = useRouter()
  const userStore = useUserStore()
  const categories = reactive([])

  form.title = ''
  form.price = ''
  form.categoryId = ''
  form.description = ''
  form.images = []

  function reset() {
    form.title = ''
    form.price = ''
    form.categoryId = ''
    form.description = ''
    form.images = []
    ElMessage.info('表单已重置')
  }

  function chooseImage() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      try {
        const data = await uploadFile(file)
        form.images.push(data.url)
        ElMessage.success('图片上传成功')
      } catch (error) {
        ElMessage.error('图片上传失败')
      }
    }
    input.click()
  }

  async function submit() {
    if (!form.title) return ElMessage.warning('请填写商品名称')
    if (!form.price || Number(form.price) <= 0) return ElMessage.warning('请填写商品价格')
    if (!form.categoryId) return ElMessage.warning('请选择商品分类')
    if (!userStore.isLogged) return ElMessage.warning('请先登录后再发布')

    try {
      await createProduct({
        title: form.title,
        priceFen: Math.round(Number(form.price) * 100),
        categoryId: Number(form.categoryId),
        condition: '9 成新',
        description: form.description,
        images: form.images,
        location: '校内自提',
      })
      ElMessage.success('发布成功')
      router.push('/my-products')
    } catch (error) {
      ElMessage.error('发布失败，请稍后重试')
    }
  }

  function mount(el) {
    root.value = el
    getCategories()
      .then((data) => categories.push(...data))
      .catch(() => ElMessage.error('分类加载失败'))

    ;['2:559', '2:563', '2:567'].forEach((id) => onNodeClick(id, chooseImage))
    onNodeClick('2:573', reset)
    onNodeClick('2:575', submit)
  }

  return { form, text, mount, categories }
}
