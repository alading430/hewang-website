import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default {
  // Contact form
  submitContact(data) {
    return api.post('/contact', data)
  },

  // Cases
  getCaseList() {
    return api.get('/cases')
  },
  getCaseDetail(id) {
    return api.get(`/cases/${id}`)
  },

  // Common
  getSiteInfo() {
    return api.get('/site')
  }
}
