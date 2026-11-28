import request from './request'

export const getFavorites = (params) => request.get('/favorites', { params })
export const addFavorite = (productId) => request.post(`/favorites/${productId}`)
export const removeFavorite = (productId) => request.delete(`/favorites/${productId}`)
