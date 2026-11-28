import { http, HttpResponse } from 'msw'
import { orders } from '../data'
import { fail, ok, page } from './shared'

const items = [...orders]

export const orderHandlers = [
  http.get('/api/orders', ({ request }) => {
    const params = new URL(request.url).searchParams
    const status = params.get('status')
    const pageNum = Number(params.get('pageNum') || 1)
    const pageSize = Number(params.get('pageSize') || 10)
    const list = status ? items.filter((item) => item.status === Number(status)) : items
    return HttpResponse.json(page(list, pageNum, pageSize))
  }),

  http.get('/api/orders/:id', ({ params }) => {
    const order = items.find((item) => item.id === Number(params.id))
    if (!order) return HttpResponse.json(fail(40400, '订单不存在'))
    return HttpResponse.json(ok(order))
  }),

  http.post('/api/orders', async ({ request }) => {
    const body = await request.json().catch(() => ({}))
    if (!body.productId) return HttpResponse.json(fail(40000, '缺少商品信息'))
    const order = {
      id: Date.now(),
      orderNo: `XZ${Date.now()}`,
      productId: body.productId,
      productTitle: body.productTitle || '校园闲置商品',
      priceFen: Number(body.priceFen || 0),
      status: 0,
      statusText: '待面交',
      dealType: body.dealType || 1,
      meetLocation: body.meetLocation || '校内自提',
      createTime: '2026-11-28 15:00:00',
    }
    items.unshift(order)
    return HttpResponse.json(ok(order))
  }),

  http.post('/api/orders/:id/confirm', ({ params }) => {
    const order = items.find((item) => item.id === Number(params.id))
    if (!order) return HttpResponse.json(fail(40400, '订单不存在'))
    order.status = 2
    order.statusText = '已完成'
    return HttpResponse.json(ok(null))
  }),

  http.post('/api/orders/:id/cancel', ({ params }) => {
    const order = items.find((item) => item.id === Number(params.id))
    if (!order) return HttpResponse.json(fail(40400, '订单不存在'))
    order.status = 3
    order.statusText = '已取消'
    return HttpResponse.json(ok(null))
  }),
]
