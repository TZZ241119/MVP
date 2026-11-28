import { http, HttpResponse } from 'msw'
import { products } from '../data'
import { fail, ok, page } from './shared'

const favoriteIds = new Set(products.map((item) => item.id))

export const favoriteHandlers = [
  http.get('/api/favorites', ({ request }) => {
    const params = new URL(request.url).searchParams
    const pageNum = Number(params.get('pageNum') || 1)
    const pageSize = Number(params.get('pageSize') || 10)
    const keyword = params.get('keyword') || ''
    let list = products.filter((item) => favoriteIds.has(item.id))
    if (keyword) list = list.filter((item) => item.title.includes(keyword))
    return HttpResponse.json(page(list, pageNum, pageSize))
  }),

  http.post('/api/favorites/:productId', ({ params }) => {
    const id = Number(params.productId)
    if (favoriteIds.has(id)) return HttpResponse.json(fail(40900, '已经收藏过该商品'))
    favoriteIds.add(id)
    return HttpResponse.json(ok(null))
  }),

  http.delete('/api/favorites/:productId', ({ params }) => {
    favoriteIds.delete(Number(params.productId))
    return HttpResponse.json(ok(null))
  }),
]
