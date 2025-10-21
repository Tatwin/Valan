import api from './api'

export const classService = {
  getClasses: async (params) => {
    const response = await api.get('/classes', { params })
    return response.data
  },

  getClass: async (id) => {
    const response = await api.get(`/classes/${id}`)
    return response.data
  },

  createClass: async (classData) => {
    const response = await api.post('/classes', classData)
    return response.data
  },

  updateClass: async (id, classData) => {
    const response = await api.put(`/classes/${id}`, classData)
    return response.data
  },

  deleteClass: async (id) => {
    const response = await api.delete(`/classes/${id}`)
    return response.data
  },

  addStudentsToClass: async (classId, studentIds) => {
    const response = await api.post(`/classes/${classId}/students`, { studentIds })
    return response.data
  },

  removeStudentFromClass: async (classId, studentId) => {
    const response = await api.delete(`/classes/${classId}/students/${studentId}`)
    return response.data
  }
}

