import http from './http'

export const orderService = {
  create(payload) {
    return http.post('/orders', payload).then((r) => r.data.data)
  },
  list() {
    return http.get('/orders').then((r) => r.data.data)
  },
  get(id) {
    return http.get(`/orders/${id}`).then((r) => r.data.data)
  },
}

export const paymentService = {
  qris(orderNumber) {
    return http.post('/payments/qris', { orderNumber }).then((r) => r.data.data)
  },
  confirm(orderNumber) {
    return http.post('/payments/confirm', { orderNumber }).then((r) => r.data.data)
  },
}

export const reportService = {
  sales() {
    return http.get('/reports/sales').then((r) => r.data.data)
  },
}
