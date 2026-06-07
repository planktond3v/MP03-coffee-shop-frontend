import http from './http'

export const productService = {
  list(params = {}) {
    return http.get('/products', { params }).then((r) => r.data.data)
  },
  get(id) {
    return http.get(`/products/${id}`).then((r) => r.data.data)
  },
  create(payload) {
    return http.post('/products', payload).then((r) => r.data.data)
  },
  update(id, payload) {
    return http.put(`/products/${id}`, payload).then((r) => r.data.data)
  },
  remove(id) {
    return http.delete(`/products/${id}`).then((r) => r.data)
  },
}

export const categoryService = {
  list() {
    return http.get('/categories').then((r) => r.data.data)
  },
}
