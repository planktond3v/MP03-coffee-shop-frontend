import http from './http'

export const authService = {
  login(payload) {
    return http.post('/auth/login', payload).then((r) => r.data.data)
  },
  register(payload) {
    return http.post('/auth/register', payload).then((r) => r.data.data)
  },
}
