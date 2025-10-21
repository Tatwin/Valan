import { useState, useEffect } from 'react'
import Card from '../Card'
import Button from '../Button'
import { classService } from '../../services/classService'
import { attendanceService } from '../../services/attendanceService'
import { Download, Calendar, Filter } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const AttendanceReports = () => {
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchClasses()
  }, [])

  const fetchClasses = async () => {
    try {
      const response = await classService.getClasses()
      setClasses(response.data)
    } catch (error) {
      toast.error('Failed to fetch classes')
    }
  }

  const generateReport = async () => {
    if (!selectedClass) {
      toast.error('Please select a class')
      return
    }

    setLoading(true)
    try {
      const params = {}
      if (startDate) params.startDate = startDate
      if (endDate) params.endDate = endDate

      const response = await attendanceService.getClassAttendanceSummary(selectedClass, params)
      setReportData(response.data)
      toast.success('Report generated successfully')
    } catch (error) {
      toast.error('Failed to generate report')
    } finally {
      setLoading(false)
    }
  }

  const exportReport = () => {
    if (!reportData) {
      toast.error('No report data to export')
      return
    }

    // Create CSV content
    const headers = ['Student ID', 'Name', 'Total Classes', 'Present', 'Absent', 'Late', 'Excused', 'Attendance %']
    const rows = reportData.studentStats.map(stat => [
      stat.student.studentId,
      stat.student.name,
      stat.total,
      stat.present,
      stat.absent,
      stat.late,
      stat.excused,
      stat.percentage
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `attendance-report-${format(new Date(), 'yyyy-MM-dd')}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    toast.success('Report exported successfully')
  }

  const chartData = reportData?.studentStats.slice(0, 10).map(stat => ({
    name: stat.student.name.split(' ')[0],
    present: stat.present,
    absent: stat.absent,
    late: stat.late
  })) || []

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance Reports</h2>
        {reportData && (
          <Button variant="success" icon={Download} onClick={exportReport}>
            Export CSV
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card title="Report Filters">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Class *
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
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
              icon={Filter}
              onClick={generateReport}
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Generating...' : 'Generate Report'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Results */}
      {reportData && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Class</p>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                  {reportData.class.name}
                </h3>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Sessions</p>
                <h3 className="text-3xl font-bold text-primary-600 mt-1">
                  {reportData.totalSessions}
                </h3>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                <h3 className="text-3xl font-bold text-green-600 mt-1">
                  {reportData.studentStats.length}
                </h3>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Attendance</p>
                <h3 className="text-3xl font-bold text-blue-600 mt-1">
                  {(reportData.studentStats.reduce((sum, s) => sum + parseFloat(s.percentage), 0) / reportData.studentStats.length).toFixed(1)}%
                </h3>
              </div>
            </Card>
          </div>

          {/* Chart */}
          <Card title="Top 10 Students - Attendance Overview">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Bar dataKey="present" fill="#10b981" name="Present" />
                <Bar dataKey="late" fill="#f59e0b" name="Late" />
                <Bar dataKey="absent" fill="#ef4444" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Student Details Table */}
          <Card title="Student-wise Attendance Details">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-dark-700/50 border-b border-gray-200 dark:border-dark-600">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Student ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Total
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Present
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Absent
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Late
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase">
                      Attendance %
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-dark-700">
                  {reportData.studentStats.map(stat => (
                    <tr key={stat.student._id} className="hover:bg-gray-50 dark:hover:bg-dark-700/50">
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {stat.student.studentId}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                        {stat.student.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-gray-700 dark:text-gray-300">
                        {stat.total}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-green-600 font-semibold">
                        {stat.present}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-red-600 font-semibold">
                        {stat.absent}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-yellow-600 font-semibold">
                        {stat.late}
                      </td>
                      <td className="px-6 py-4 text-sm text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-white font-semibold ${
                          parseFloat(stat.percentage) >= 75 ? 'bg-green-500' : 
                          parseFloat(stat.percentage) >= 60 ? 'bg-yellow-500' : 
                          'bg-red-500'
                        }`}>
                          {stat.percentage}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

export default AttendanceReports

