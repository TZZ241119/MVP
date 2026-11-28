import { authHandlers } from './auth'
import { favoriteHandlers } from './favorite'
import { orderHandlers } from './order'
import { productHandlers } from './product'
import { userHandlers } from './user'

export const handlers = [
  ...authHandlers,
  ...userHandlers,
  ...productHandlers,
  ...favoriteHandlers,
  ...orderHandlers,
]
