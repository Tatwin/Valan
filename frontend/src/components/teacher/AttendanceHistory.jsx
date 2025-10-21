import { useState, useEffect } from 'react'
import Card from '../Card'
import Table from '../Table'
import Button from '../Button'
import { attendanceService } from '../../services/attendanceService'
import { classService } from '../../services/classService'
import { Search, Eye, Download } from 'lucide-react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import Modal from '../Modal'

const AttendanceHistory = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    fetchClasses()
    fetchAttendance()
  }, [])

  const fetchClasses = async () => {
    try {
      const response = await classService.getClasses()
      setClasses(response.data)
    } catch (error) {
      toast.error('Failed to fetch classes')
    }
  }

  const fetchAttendance = async () => {
    setLoading(true)
    try {
      const params = {}
      if (selectedClass) params.classId = selectedClass
      if (startDate) params.startDate = startDate
      if (endDate) params.endDate = endDate

      const response = await attendanceService.getAttendanceRecords(params)
      setAttendanceRecords(response.data)
    } catch (error) {
      toast.error('Failed to fetch attendance records')
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = () => {
    fetchAttendance()
  }

  const handleViewDetails = async (record) => {
    try {
      const response = await attendanceService.getAttendance(record._id)
      setSelectedRecord(response.data)
      setShowModal(true)
    } catch (error) {
      toast.error('Failed to fetch attendance details')
    }
  }

  const getStatusStats = (records) => {
    const stats = {
      present: 0,
      absent: 0,
      late: 0,
      excused: 0
    }

    records.forEach(record => {
      stats[record.status]++
    })

    return stats
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance History</h2>

      {/* Filters */}
      <Card title="Filters">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Class
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Classes</option>
              {classes.map(cls => (
                <option key={cls._id} value={cls._id}>
                  {cls.name} ({cls.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-end">
            <Button
              variant="primary"
              icon={Search}
              onClick={handleFilter}
              className="w-full"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Records Table */}
      <Card>
        <Table
          headers={['Date', 'Class', 'Students', 'Present', 'Absent', 'Late', 'Actions']}
          data={attendanceRecords}
          emptyMessage="No attendance records found"
          renderRow={(record) => {
            const stats = getStatusStats(record.records)
            return (
              <tr key={record._id} className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                  {format(new Date(record.date), 'MMM dd, yyyy')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                  {record.class?.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                  {record.records.length}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                  {stats.present}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">
                  {stats.absent}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-semibold">
                  {stats.late}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Eye}
                    onClick={() => handleViewDetails(record)}
                  >
                    View
                  </Button>
                </td>
              </tr>
            )
          }}
        />
      </Card>

      {/* Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Attendance Details"
        size="lg"
      >
        {selectedRecord && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-dark-700/50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Class</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {selectedRecord.class?.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {format(new Date(selectedRecord.date), 'MMMM dd, yyyy')}
                </p>
              </div>
            </div>

            {selectedRecord.sessionNotes && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Session Notes</p>
                <p className="text-gray-900 dark:text-white">{selectedRecord.sessionNotes}</p>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-dark-700/50 border-b border-gray-200 dark:border-dark-600">
                    <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Student
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Status
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Remarks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-dark-700">
                  {selectedRecord.records.map(record => (
                    <tr key={record._id}>
                      <td className="px-4 py-3 text-sm">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {record.student.name}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {record.student.studentId}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold text-white ${
                          record.status === 'present' ? 'bg-green-500' :
                          record.status === 'absent' ? 'bg-red-500' :
                          record.status === 'late' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                        {record.remarks || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default AttendanceHistory

