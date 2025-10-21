import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import StatCard from '../StatCard'
import Card from '../Card'
import { CheckCircle, XCircle, Clock, Award, TrendingUp } from 'lucide-react'
import { attendanceService } from '../../services/attendanceService'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'

const StudentHome = () => {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      const response = await attendanceService.getStudentAttendanceSummary(user._id)
      setSummary(response.data)
    } catch (error) {
      toast.error('Failed to fetch attendance summary')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const pieData = [
    { name: 'Present', value: summary?.summary.present || 0, color: '#10b981' },
    { name: 'Absent', value: summary?.summary.absent || 0, color: '#ef4444' },
    { name: 'Late', value: summary?.summary.late || 0, color: '#f59e0b' },
    { name: 'Excused', value: summary?.summary.excused || 0, color: '#3b82f6' }
  ]

  const monthlyData = summary?.records.slice(0, 10).map(record => ({
    date: new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: record.status === 'present' || record.status === 'late' ? 1 : 0
  })) || []

  const attendancePercentage = parseFloat(summary?.summary.attendancePercentage || 0)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Greeting */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h2>
        <p className="text-primary-100">Here's your attendance overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Classes"
          value={summary?.summary.totalClasses || 0}
          icon={Award}
          color="primary"
          subtitle="Sessions attended"
        />
        <StatCard
          title="Present"
          value={summary?.summary.present || 0}
          icon={CheckCircle}
          color="success"
          subtitle="Days present"
        />
        <StatCard
          title="Absent"
          value={summary?.summary.absent || 0}
          icon={XCircle}
          color="danger"
          subtitle="Days absent"
        />
        <StatCard
          title="Attendance %"
          value={`${attendancePercentage}%`}
          icon={TrendingUp}
          color={attendancePercentage >= 75 ? 'success' : attendancePercentage >= 60 ? 'warning' : 'danger'}
          subtitle={attendancePercentage >= 75 ? 'Excellent!' : attendancePercentage >= 60 ? 'Good' : 'Need improvement'}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card title="Attendance Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Bar Chart */}
        <Card title="Recent Attendance (Last 10 Days)">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Performance Card */}
      <Card title="Performance Insights">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-700 dark:text-green-400">Present Rate</span>
              <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <p className="text-2xl font-bold text-green-800 dark:text-green-300">
              {summary?.summary.totalClasses > 0
                ? ((summary.summary.present / summary.summary.totalClasses) * 100).toFixed(1)
                : 0}%
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-900/10 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Late Days</span>
              <Clock size={20} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-yellow-800 dark:text-yellow-300">
              {summary?.summary.late || 0}
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-blue-700 dark:text-blue-400">Excused</span>
              <Award size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-blue-800 dark:text-blue-300">
              {summary?.summary.excused || 0}
            </p>
          </div>
        </div>

        {attendancePercentage < 75 && (
          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded">
            <p className="text-sm text-yellow-800 dark:text-yellow-300">
              ⚠️ Your attendance is below 75%. Please maintain regular attendance to meet the minimum requirement.
            </p>
          </div>
        )}
      </Card>

      {/* Student Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Student Information">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-dark-700">
              <span className="text-gray-600 dark:text-gray-400">Student ID</span>
              <span className="font-semibold text-gray-900 dark:text-white">{user?.studentId}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-dark-700">
              <span className="text-gray-600 dark:text-gray-400">Email</span>
              <span className="font-semibold text-gray-900 dark:text-white">{user?.email}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-dark-700">
              <span className="text-gray-600 dark:text-gray-400">Department</span>
              <span className="font-semibold text-gray-900 dark:text-white">{user?.department}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600 dark:text-gray-400">Class</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {user?.class?.name || 'Not assigned'}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Attendance Guidelines">
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                ✓
              </div>
              <p>Maintain at least 75% attendance to be eligible for exams</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                i
              </div>
              <p>Use the QR scanner feature for quick attendance marking</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                !
              </div>
              <p>Check your attendance regularly to track your progress</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                📅
              </div>
              <p>View detailed attendance history in the Calendar section</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default StudentHome

