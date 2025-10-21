import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Card from '../Card'
import Table from '../Table'
import { attendanceService } from '../../services/attendanceService'
import { Calendar, Download } from 'lucide-react'
import Button from '../Button'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const MyAttendance = () => {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAttendance()
  }, [])

  const fetchAttendance = async () => {
    try {
      const response = await attendanceService.getStudentAttendanceSummary(user._id)
      setSummary(response.data)
    } catch (error) {
      toast.error('Failed to fetch attendance')
    } finally {
      setLoading(false)
    }
  }

  const exportAttendance = () => {
    if (!summary) return

    const headers = ['Date', 'Class', 'Status', 'Remarks']
    const rows = summary.records.map(record => [
      format(new Date(record.date), 'MMM dd, yyyy'),
      record.class?.name || '-',
      record.status,
      record.remarks || '-'
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `my-attendance-${format(new Date(), 'yyyy-MM-dd')}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    toast.success('Attendance exported successfully')
  }

  const getStatusBadge = (status) => {
    const colors = {
      present: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      absent: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
      late: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
      excused: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
    }

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${colors[status]}`}>
        {status}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Attendance</h2>
        <Button variant="success" icon={Download} onClick={exportAttendance}>
          Export CSV
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
              {summary?.summary.totalClasses}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Present</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {summary?.summary.present}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Absent</p>
            <p className="text-3xl font-bold text-red-600 mt-1">
              {summary?.summary.absent}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Late</p>
            <p className="text-3xl font-bold text-yellow-600 mt-1">
              {summary?.summary.late}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Percentage</p>
            <p className={`text-3xl font-bold mt-1 ${
              parseFloat(summary?.summary.attendancePercentage) >= 75 ? 'text-green-600' :
              parseFloat(summary?.summary.attendancePercentage) >= 60 ? 'text-yellow-600' :
              'text-red-600'
            }`}>
              {summary?.summary.attendancePercentage}%
            </p>
          </div>
        </Card>
      </div>

      {/* Attendance Records */}
      <Card title="Attendance History">
        <Table
          headers={['Date', 'Class', 'Status', 'Remarks']}
          data={summary?.records || []}
          emptyMessage="No attendance records found"
          renderRow={(record) => (
            <tr key={`${record.date}-${record.class?._id}`} className="hover:bg-gray-50 dark:hover:bg-dark-700/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span>{format(new Date(record.date), 'MMM dd, yyyy')}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                {record.class?.name || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                {getStatusBadge(record.status)}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                {record.remarks || '-'}
              </td>
            </tr>
          )}
        />
      </Card>
    </div>
  )
}

export default MyAttendance

