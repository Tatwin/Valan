import { useState, useEffect } from 'react'
import Card from '../Card'
import Button from '../Button'
import { classService } from '../../services/classService'
import { attendanceService } from '../../services/attendanceService'
import { Save, Calendar as CalendarIcon, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const MarkAttendance = () => {
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [sessionNotes, setSessionNotes] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchClasses()
  }, [])

  useEffect(() => {
    if (selectedClass) {
      fetchStudents()
      checkExistingAttendance()
    }
  }, [selectedClass, date])

  const fetchClasses = async () => {
    try {
      const response = await classService.getClasses()
      setClasses(response.data)
    } catch (error) {
      toast.error('Failed to fetch classes')
    }
  }

  const fetchStudents = async () => {
    try {
      const classData = await classService.getClass(selectedClass)
      setStudents(classData.data.students || [])
      
      // Initialize attendance state
      const initialAttendance = {}
      classData.data.students.forEach(student => {
        initialAttendance[student._id] = { status: 'present', remarks: '' }
      })
      setAttendance(initialAttendance)
    } catch (error) {
      toast.error('Failed to fetch students')
    }
  }

  const checkExistingAttendance = async () => {
    try {
      const response = await attendanceService.getAttendanceRecords({
        classId: selectedClass,
        startDate: date,
        endDate: date
      })

      if (response.data.length > 0) {
        const existingRecord = response.data[0]
        const existingAttendance = {}
        
        existingRecord.records.forEach(record => {
          existingAttendance[record.student._id] = {
            status: record.status,
            remarks: record.remarks
          }
        })
        
        setAttendance(existingAttendance)
        setSessionNotes(existingRecord.sessionNotes || '')
        toast.info('Loaded existing attendance for this date')
      }
    } catch (error) {
      // No existing attendance found
    }
  }

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], status }
    }))
  }

  const handleRemarksChange = (studentId, remarks) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], remarks }
    }))
  }

  const markAllPresent = () => {
    const updatedAttendance = {}
    students.forEach(student => {
      updatedAttendance[student._id] = { status: 'present', remarks: '' }
    })
    setAttendance(updatedAttendance)
    toast.success('All students marked as present')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!selectedClass) {
      toast.error('Please select a class')
      return
    }

    setLoading(true)
    try {
      const records = students.map(student => ({
        student: student._id,
        status: attendance[student._id]?.status || 'present',
        remarks: attendance[student._id]?.remarks || ''
      }))

      await attendanceService.markAttendance({
        classId: selectedClass,
        date,
        records,
        sessionNotes
      })

      toast.success('Attendance marked successfully')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'bg-green-500'
      case 'absent':
        return 'bg-red-500'
      case 'late':
        return 'bg-yellow-500'
      case 'excused':
        return 'bg-blue-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mark Attendance</h2>
        {students.length > 0 && (
          <Button variant="outline" onClick={markAllPresent}>
            Mark All Present
          </Button>
        )}
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select Class *
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                required
              >
                <option value="">Select a class</option>
                {classes.map(cls => (
                  <option key={cls._id} value={cls._id}>
                    {cls.name} ({cls.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>

          {/* Students List */}
          {students.length > 0 && (
            <>
              <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                <Users size={20} />
                <span className="font-medium">{students.length} Students</span>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {students.map(student => (
                  <div
                    key={student._id}
                    className="p-4 bg-gray-50 dark:bg-dark-700/50 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {student.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {student.studentId} | {student.email}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                          Status
                        </label>
                        <div className="flex space-x-2">
                          {['present', 'absent', 'late', 'excused'].map(status => (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleStatusChange(student._id, status)}
                              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${
                                attendance[student._id]?.status === status
                                  ? `${getStatusColor(status)} text-white shadow-lg`
                                  : 'bg-gray-200 dark:bg-dark-600 text-gray-700 dark:text-gray-300'
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                          Remarks
                        </label>
                        <input
                          type="text"
                          value={attendance[student._id]?.remarks || ''}
                          onChange={(e) => handleRemarksChange(student._id, e.target.value)}
                          placeholder="Optional remarks"
                          className="w-full px-3 py-1.5 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Session Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Session Notes
                </label>
                <textarea
                  value={sessionNotes}
                  onChange={(e) => setSessionNotes(e.target.value)}
                  placeholder="What topics were covered in this session?"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Submit */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  icon={Save}
                  disabled={loading}
                  size="lg"
                >
                  {loading ? 'Saving...' : 'Save Attendance'}
                </Button>
              </div>
            </>
          )}
        </form>
      </Card>
    </div>
  )
}

export default MarkAttendance

