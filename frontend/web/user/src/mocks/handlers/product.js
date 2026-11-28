import { http, HttpResponse } from 'msw'
import { categories, comments, products } from '../data'
import { fail, ok, page } from './shared'

const items = [...products]
const commentList = [...comments]

export const productHandlers = [
  http.get('/api/categories', () => HttpResponse.json(ok(categories))),

  http.get('/api/products', ({ request }) => {
    const params = new URL(request.url).searchParams
    const keyword = params.get('keyword') || ''
    const categoryId = Number(params.get('categoryId') || 0)
    const sortType = Number(params.get('sortType') || 1)
    const mine = params.get('mine') === '1'
    const status = Number(params.get('status') || 1)
    const pageNum = Number(params.get('pageNum') || 1)
    const pageSize = Number(params.get('pageSize') || 10)

    let list = items.filter((item) => item.status === status)
    if (keyword) list = list.filter((item) => item.title.includes(keyword))
    if (categoryId) list = list.filter((item) => item.categoryId === categoryId)
    if (mine) list = list.slice(0, 4)
    if (sortType === 2) list = [...list].sort((a, b) => b.id - a.id)
    if (sortType === 3) list = [...list].sort((a, b) => a.priceFen - b.priceFen)

    return HttpResponse.json(page(list, pageNum, pageSize))
  }),

  http.get('/api/products/:id', ({ params }) => {
    const product = items.find((item) => item.id === Number(params.id))
    if (!product) return HttpResponse.json(fail(40400, '商品不存在或已下架'))
    return HttpResponse.json(ok({ ...product, comments: commentList.filter((c) => c.productId === product.id) }))
  }),

  http.post('/api/products', async ({ request }) => {
    const body = await request.json().catch(() => ({}))
    if (!body.title || !body.priceFen || !body.categoryId) {
      return HttpResponse.json(fail(40000, '请填写商品名称、价格和分类'))
    }
    const product = {
      id: Date.now(),
      title: body.title,
      priceFen: Number(body.priceFen),
      originalFen: Number(body.priceFen),
      categoryId: Number(body.categoryId),
      condition: body.condition || '9 成新',
      description: body.description || '',
      cover: products[0].cover,
      images: body.images?.length ? body.images : [products[0].cover],
      sellerName: '林同学',
      sellerCollege: '计算机学院',
      location: body.location || '校内自提',
      timeText: '刚刚',
      publishTime: '2026-11-28 15:00:00',
      viewCount: 0,
      favoriteCount: 0,
      status: 1,
      seller: { id: 1, nickname: '林同学', college: '计算机学院', credit: 4.9, dealCount: 12 },
    }
    items.unshift(product)
    return HttpResponse.json(ok(product))
  }),

  http.post('/api/products/:id/offline', ({ params }) => {
    const product = items.find((item) => item.id === Number(params.id))
    if (!product) return HttpResponse.json(fail(40400, '商品不存在'))
    product.status = 2
    return HttpResponse.json(ok(null))
  }),

  http.delete('/api/products/:id', ({ params }) => {
    const index = items.findIndex((item) => item.id === Number(params.id))
    if (index < 0) return HttpResponse.json(fail(40400, '商品不存在'))
    items.splice(index, 1)
    return HttpResponse.json(ok(null))
  }),

  http.get('/api/products/:id/comments', ({ params }) =>
    HttpResponse.json(ok(commentList.filter((c) => c.productId === Number(params.id)))),
  ),

  http.post('/api/products/:id/comments', async ({ params, request }) => {
    const body = await request.json().catch(() => ({}))
    if (!body.content) return HttpResponse.json(fail(40000, '留言内容不能为空'))
    const comment = {
      id: Date.now(),
      productId: Number(params.id),
      author: '林同学',
      content: body.content,
      timeText: '刚刚',
    }
    commentList.unshift(comment)
    return HttpResponse.json(ok(comment))
  }),
]
