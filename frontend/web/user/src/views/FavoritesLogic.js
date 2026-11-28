import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { getFavorites, removeFavorite } from '@/api/favorite'
import { useArdot } from '@/composables/useArdot'
import { buildProductMaps } from './ardotMockMap'

export function useFavoritesLogic() {
  const { root, form, text, setText, onNodeClick, onTextClick, patchImages } = useArdot()
  const router = useRouter()
  let currentList = []

  form.keyword = ''

  async function load(sortType = 1) {
    try {
      const data = await getFavorites({ keyword: form.keyword, pageNum: 1, pageSize: 10 })
      currentList = sortType === 3 ? [...data.list].sort((a, b) => a.priceFen - b.priceFen) : data.list
      const map = buildProductMaps(currentList)
      map['共 8 件 · 收藏的商品降价时会提醒你'] = `共 ${currentList.length} 件 · 收藏的商品降价时会提醒你`
      setText(map)
      patchImages(currentList.map((item) => item.cover), '[data-name^="收藏图"], [data-name^="商品图"]')

      const buttons = root.value?.querySelectorAll('[data-name="取消收藏按钮"]') || []
      buttons.forEach((button, index) => {
        button.onclick = async () => {
          const product = currentList[index]
          if (!product) return
          try {
            await removeFavorite(product.id)
            ElMessage.success('已取消收藏')
            await load(sortType)
          } catch (error) {
            ElMessage.error('取消收藏失败')
          }
        }
      })
    } catch (error) {
      ElMessage.error('收藏列表加载失败')
    }
  }

  function mount(el) {
    root.value = el
    load()
    onNodeClick('2:604', () => load())
    onNodeClick('2:607', () => router.push('/publish'))
    onTextClick('最近收藏', () => load(1))
    onTextClick('价格最低', () => load(3))
  }

  return { form, text, mount }
}
