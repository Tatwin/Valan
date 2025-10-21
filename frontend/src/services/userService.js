import api from './api'

export const userService = {
  getUsers: async (params) => {
    const response = await api.get('/users', { params })
    return response.data
  },

  getUser: async (id) => {
    const response = await api.get(`/users/${id}`)
    return response.data
  },

  createUser: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  updateUser: async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData)
    return response.data
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`)
    return response.data
  },

  getTeachers: async () => {
    const response = await api.get('/users/teachers')
    return response.data
  },

  getStudentsByClass: async (classId) => {
    const response = await api.get(`/users/students/class/${classId}`)
    return response.data
  }
}

