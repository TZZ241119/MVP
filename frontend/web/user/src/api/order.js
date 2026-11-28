import request from './request'

export const getOrders = (params) => request.get('/orders', { params })
export const getOrder = (id) => request.get(`/orders/${id}`)
export const createOrder = (data) => request.post('/orders', data)
export const confirmOrder = (id) => request.post(`/orders/${id}/confirm`)
export const cancelOrder = (id) => request.post(`/orders/${id}/cancel`)
