import { http, HttpResponse } from 'msw'
import { user } from '../data'
import { fail, ok } from './shared'

export const authHandlers = [
  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json().catch(() => ({}))
    if (!body.username || !body.password || body.password.length < 6) {
      return HttpResponse.json(fail(40000, '请输入学号和密码（至少 6 位）'))
    }
    return HttpResponse.json(
      ok({
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        expiresIn: 7200,
        user: { id: user.id, nickname: user.nickname, avatar: user.avatar, campus: user.campus },
      }),
    )
  }),

  http.post('/api/auth/register', async ({ request }) => {
    const body = await request.json().catch(() => ({}))
    if (!body.username || !body.nickname || !body.password || body.password !== body.confirmPassword) {
      return HttpResponse.json(fail(40000, '请检查注册信息，两次密码需一致'))
    }
    if (body.username === 'taken') {
      return HttpResponse.json(fail(40900, '该学号已被注册'))
    }
    return HttpResponse.json(
      ok({
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        expiresIn: 7200,
        user: { id: user.id, nickname: body.nickname, avatar: '', campus: user.campus },
      }),
    )
  }),

  http.post('/api/auth/refresh', () =>
    HttpResponse.json(ok({ accessToken: 'mock-access-token-refreshed', refreshToken: 'mock-refresh-token' })),
  ),
]
