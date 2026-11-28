import { ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
import { addFavorite } from '@/api/favorite'
import { createComment, getComments, getProduct } from '@/api/product'
import { useArdot } from '@/composables/useArdot'
import { priceText } from './ardotMockMap'

export function useDetailLogic() {
  const { root, form, text, setText, onNodeClick, onTextClick, patchImages } = useArdot()
  const route = useRoute()
  const router = useRouter()
  form.message = ''
  let productId = 1

  async function load() {
    try {
      const product = await getProduct(productId)
      const comments = await getComments(productId)
      const discount = product.originalFen
        ? Math.round((1 - product.priceFen / product.originalFen) * 100)
        : 0

      setText({
        '考研英语真题解析 全新未拆封 附赠手写笔记': product.title,
        '¥32': priceText(product.priceFen),
        '原价 ¥68 · 已省 53%': product.originalFen
          ? `原价 ${priceText(product.originalFen)} · 已省 ${discount}%`
          : '',
        '9 成新': product.condition,
        '陈同学 · 文学院': `${product.sellerName} · ${product.sellerCollege}`,
        '信誉 4.9 · 已成交 12 单': `信誉 ${product.seller.credit} · 已成交 ${product.seller.dealCount} 单`,
        '2 小时前发布 · 东区宿舍': `${product.timeText}发布 · ${product.location}`,
        '去年备考时买的真题册，只刷过前两套，答案册和手写笔记都在，书页平整没有标记。\n': product.description,
        '原价 68 元，现在 32 元出，可以走宿舍楼下自提，也能在教学楼当面看货。喜欢的话留言就好，当天回复。': `支持${product.location}，当面验货更放心。有问题欢迎留言，当天回复。`,
        '留言 (12)': `留言 (${comments.length})`,
        '苏同学': comments[0]?.author || '苏同学',
        '何同学': comments[1]?.author || '何同学',
        '请问笔记是手写的吗？可以约周三下午在图书馆门口看货吗？': comments[0]?.content || '',
        '已经私信啦，想确认一下答案册是不是完整的，可以顺丰吗？': comments[1]?.content || '',
        '3 分钟前': comments[0]?.timeText || '',
        '1 小时前': comments[1]?.timeText || '',
      })

      patchImages(
        Array(6).fill(product.cover),
        '[data-name^="商品图"], [data-name^="缩略图"], [data-name^="主图"]',
      )
    } catch (error) {
      ElMessage.error('商品详情加载失败')
    }
  }

  async function favorite() {
    try {
      await addFavorite(productId)
      ElMessage.success('收藏成功')
    } catch (error) {
      ElMessage.error('收藏失败')
    }
  }

  async function submitComment() {
    if (!form.message) {
      ElMessage.warning('请先填写留言内容')
      return
    }
    try {
      await createComment(productId, { content: form.message })
      form.message = ''
      ElMessage.success('留言已提交')
      await load()
    } catch (error) {
      ElMessage.error('留言失败')
    }
  }

  function mount(el) {
    root.value = el
    productId = Number(route.params.id) || 1
    load()
    onNodeClick('2:470', favorite)
    onNodeClick('2:474', () => ElMessage.info('已向卖家发送联系请求'))
    onNodeClick('2:483', submitComment)
    onTextClick('首页', () => router.push('/'))
  }

  return { form, text, mount }
}
