import { http, HttpResponse } from 'msw'
import { permissions, user } from '../data'
import { fail, ok } from './shared'

export const userHandlers = [
  http.get('/api/user/info', ({ request }) => {
    const auth = request.headers.get('Authorization')
    if (!auth) return HttpResponse.json(fail(40100, '请先登录'))
    return HttpResponse.json(ok(user))
  }),

  http.put('/api/user/info', async ({ request }) => {
    const body = await request.json().catch(() => ({}))
    return HttpResponse.json(ok({ ...user, ...body }))
  }),

  http.get('/api/user/permissions', () => HttpResponse.json(ok(permissions))),

  http.post('/api/files/upload', () => HttpResponse.json(ok({ url: '/src/assets/ardot/img114.png' }))),
]
