import request from './request'

export const getProducts = (params) => request.get('/products', { params })
export const getProduct = (id) => request.get(`/products/${id}`)
export const createProduct = (data) => request.post('/products', data)
export const offlineProduct = (id) => request.post(`/products/${id}/offline`)
export const deleteProduct = (id) => request.delete(`/products/${id}`)
export const getComments = (id) => request.get(`/products/${id}/comments`)
export const createComment = (id, data) => request.post(`/products/${id}/comments`, data)
