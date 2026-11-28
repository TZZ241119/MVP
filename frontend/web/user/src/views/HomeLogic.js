import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { getProducts } from '@/api/product'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'
import { buildProductMaps, HOME_TITLES, PICKUP_META, PRICES } from './ardotMockMap'

export function useHomeLogic() {
  const { root, form, text, setText, onNodeClick, onTextClick, patchImages } = useArdot()
  const router = useRouter()
  const userStore = useUserStore()
  form.keyword = ''

  async function load(sortType = 1) {
    try {
      const data = await getProducts({ keyword: form.keyword, sortType, pageNum: 1, pageSize: 8 })
      const map = buildProductMaps(data.list, HOME_TITLES, PRICES, PICKUP_META)
      map['共 128 件闲置好物'] = `共 ${data.total} 件闲置好物`
      map['今日新增 16 件闲置'] = `今日新增 ${data.total} 件闲置`
      map['林同学'] = userStore.nickname
      setText(map)
      patchImages(data.list.map((item) => item.cover))
    } catch (error) {
      ElMessage.error('闲置广场加载失败')
    }
  }

  function mount(el) {
    root.value = el
    load()
    onNodeClick('2:17', () => load())
    onNodeClick('2:23', () => router.push('/publish'))
    onNodeClick('2:32', () => router.push('/'))
    onNodeClick('2:36', () => router.push('/publish'))
    onNodeClick('2:41', () => router.push('/favorites'))
    onNodeClick('2:46', () => router.push('/profile'))
    onNodeClick('2:74', () => router.push('/publish'))
    onTextClick('全部闲置', () => load(1))
    onTextClick('最新发布', () => load(2))
    onTextClick('价格最低', () => load(3))
    onTextClick('距我最近', () => load(2))
  }

  return { form, text, mount }
}
