import axios from 'axios'

// In production, set VITE_API_URL to the API's base URL (no trailing slash).
// In development it stays empty, so requests go through the Vite proxy to localhost:5000.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
})

// Attach token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('zblog_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Global response error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only treat a 401 as an expired session if the user was logged in.
    // A wrong password also returns 401 and should just show its error message.
    if (error.response?.status === 401 && localStorage.getItem('zblog_token')) {
      localStorage.removeItem('zblog_token')
      localStorage.removeItem('zblog_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
