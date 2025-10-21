import api from './api'

export const attendanceService = {
  markAttendance: async (attendanceData) => {
    const response = await api.post('/attendance', attendanceData)
    return response.data
  },

  getAttendanceRecords: async (params) => {
    const response = await api.get('/attendance', { params })
    return response.data
  },

  getAttendance: async (id) => {
    const response = await api.get(`/attendance/${id}`)
    return response.data
  },

  getStudentAttendanceSummary: async (studentId) => {
    const response = await api.get(`/attendance/student/${studentId}/summary`)
    return response.data
  },

  getClassAttendanceSummary: async (classId, params) => {
    const response = await api.get(`/attendance/class/${classId}/summary`, { params })
    return response.data
  },

  generateQRCode: async (classId, date) => {
    const response = await api.post('/attendance/qr/generate', { classId, date })
    return response.data
  },

  scanQRCode: async (qrData) => {
    const response = await api.post('/attendance/qr/scan', { qrData })
    return response.data
  }
}

