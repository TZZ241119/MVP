import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { deleteProduct, getProducts, offlineProduct } from '@/api/product'
import { updateUserInfo } from '@/api/user'
import { useArdot } from '@/composables/useArdot'
import { useUserStore } from '@/stores/user'
import { PRICES, PROFILE_STATS, PROFILE_TITLES, buildProductMaps, priceText } from './ardotMockMap'

export function useProfileLogic() {
  const { root, form, text, setText, onNodeClick, onTextClick } = useArdot()
  const router = useRouter()
  const userStore = useUserStore()
  let currentList = []

  form.keyword = ''

  async function load() {
    try {
      const data = await getProducts({ mine: 1, pageNum: 1, pageSize: 10 })
      currentList = data.list
      const map = buildProductMaps(currentList, PROFILE_TITLES, PRICES.slice(0, 4), PROFILE_STATS)
      map['当前 8 件在售 · 2 件已下架'] = `当前 ${data.list.filter((item) => item.status === 1).length} 件在售 · 0 件已下架`
      map['林同学'] = userStore.nickname
      map['计算机学院 · 2024 级　喜欢淘二手书和桌搭好物，闲置优先校内面交。'] =
        `${userStore.userInfo?.campus || '计算机学院 · 2024 级'}　${userStore.userInfo?.bio || '喜欢淘二手书和桌搭好物，闲置优先校内面交。'}`
      map['发布 8 · 收藏 8 · 成交 12 · 信誉 4.9'] =
        `发布 ${userStore.userInfo?.publishCount || 8} · 收藏 ${userStore.userInfo?.favoriteCount || 8} · 成交 ${userStore.userInfo?.dealCount || 12} · 信誉 ${userStore.userInfo?.credit || 4.9}`
      setText(map)
      bindActions()
    } catch (error) {
      ElMessage.error('我的闲置加载失败')
    }
  }

  function bindActions() {
    const detailButtons = root.value?.querySelectorAll('[data-name="按钮 - 查看详情"]') || []
    const offlineButtons = root.value?.querySelectorAll('[data-name="按钮 - 下架"]') || []
    const deleteButtons = root.value?.querySelectorAll('[data-name="按钮 - 删除"]') || []

    detailButtons.forEach((button, index) => {
      button.onclick = () => router.push(`/product/${currentList[index]?.id || 1}`)
    })
    offlineButtons.forEach((button, index) => {
      button.onclick = async () => {
        const product = currentList[index]
        if (!product) return
        await offlineProduct(product.id)
        ElMessage.success('已下架')
        await load()
      }
    })
    deleteButtons.forEach((button, index) => {
      button.onclick = async () => {
        const product = currentList[index]
        if (!product) return
        await ElMessageBox.confirm('确认删除这件闲置吗？', '提示', { type: 'warning' })
        await deleteProduct(product.id)
        ElMessage.success('已删除')
        await load()
      }
    })
  }

  async function editProfile() {
    try {
      const { value } = await ElMessageBox.prompt('输入新的昵称', '编辑资料', {
        inputValue: userStore.nickname,
      })
      if (!value) return
      const updated = await updateUserInfo({ nickname: value })
      userStore.userInfo = updated
      ElMessage.success('资料已更新')
      await load()
    } catch (error) {
      if (error !== 'cancel' && error?.message !== 'cancel') ElMessage.error('更新失败')
    }
  }

  function mount(el) {
    root.value = el
    if (userStore.isLogged) userStore.fetchInfo().catch(() => {})
    load()
    onNodeClick('2:730', editProfile)
    onTextClick('我的收藏', () => router.push('/favorites'))
    onTextClick('我的发布', () => load())
  }

  return { form, text, mount }
}
