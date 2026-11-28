import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { getProducts } from '@/api/product'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'
import { buildProductMaps } from './ardotMockMap'

export function useSquareLogic() {
  const { root, form, text, setText, onNodeClick, onTextClick, patchImages } = useArdot()
  const router = useRouter()
  const userStore = useUserStore()
  form.keyword = ''
  let sortType = 1

  async function load() {
    try {
      const data = await getProducts({
        keyword: form.keyword,
        sortType,
        pageNum: form.pageNum || 1,
        pageSize: 8,
      })
      const map = buildProductMaps(data.list)
      map['共 128 件闲置 · 每页 8 件'] = `共 ${data.total} 件闲置 · 每页 8 件`
      map['林同学'] = userStore.nickname
      setText(map)
      patchImages(data.list.map((item) => item.cover))
    } catch (error) {
      ElMessage.error('闲置广场加载失败')
    }
  }

  function changeSort(type) {
    sortType = type
    form.pageNum = 1
    load()
  }

  function goPage(page) {
    form.pageNum = page
    load()
  }

  function mount(el) {
    root.value = el
    form.pageNum = 1
    load()
    onNodeClick('2:315', () => {
      form.pageNum = 1
      load()
    })
    onNodeClick('2:327', () => router.push('/publish'))
    onTextClick('综合推荐', () => changeSort(1))
    onTextClick('最新发布', () => changeSort(2))
    onTextClick('价格最低', () => changeSort(3))
    ;['1', '2', '3', '4'].forEach((label) => onTextClick(label, () => goPage(Number(label))))
  }

  return { form, text, mount }
}
