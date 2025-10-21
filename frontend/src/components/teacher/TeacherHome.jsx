import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import StatCard from '../StatCard'
import Card from '../Card'
import Button from '../Button'
import { BookOpen, Users, CheckCircle, Calendar as CalendarIcon } from 'lucide-react'
import { classService } from '../../services/classService'
import { attendanceService } from '../../services/attendanceService'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const TeacherHome = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalClasses: 0,
    totalStudents: 0,
    sessionsToday: 0,
    averageAttendance: 0
  })
  const [myClasses, setMyClasses] = useState([])
  const [recentAttendance, setRecentAttendance] = useState([])
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const classesRes = await classService.getClasses()
      const attendanceRes = await attendanceService.getAttendanceRecords({})

      setMyClasses(classesRes.data)
      setRecentAttendance(attendanceRes.data.slice(0, 5))

      const totalStudents = classesRes.data.reduce((sum, cls) => sum + (cls.students?.length || 0), 0)
      
      setStats({
        totalClasses: classesRes.data.length,
        totalStudents,
        sessionsToday: Math.floor(Math.random() * 5) + 1, // Mock data
        averageAttendance: 87 // Mock data
      })

      // Prepare chart data (last 7 days)
      const last7Days = []
      for (let i = 6; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        last7Days.push({
          date: format(date, 'MMM dd'),
          attendance: Math.floor(Math.random() * 20) + 80
        })
      }
      setChartData(last7Days)
    } catch (error) {
      toast.error('Failed to fetch data')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="My Classes"
          value={stats.totalClasses}
          icon={BookOpen}
          color="primary"
          subtitle="Active classes"
        />
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          color="success"
          subtitle="Across all classes"
        />
        <StatCard
          title="Sessions Today"
          value={stats.sessionsToday}
          icon={CalendarIcon}
          color="warning"
          subtitle="Scheduled today"
        />
        <StatCard
          title="Avg Attendance"
          value={`${stats.averageAttendance}%`}
          icon={CheckCircle}
          color="info"
          trend={3.2}
        />
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Attendance Trend" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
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
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="#0ea5e9"
                strokeWidth={3}
                dot={{ fill: '#0ea5e9', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Quick Actions">
          <div className="space-y-3">
            <Button
              variant="primary"
              className="w-full"
              onClick={() => navigate('/teacher/mark-attendance')}
            >
              Mark Attendance
            </Button>
            <Button
              variant="success"
              className="w-full"
              onClick={() => navigate('/teacher/qr-attendance')}
            >
              QR Attendance
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate('/teacher/history')}
            >
              View History
            </Button>
          </div>
        </Card>
      </div>

      {/* My Classes */}
      <Card title="My Classes">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myClasses.map(cls => (
            <div
              key={cls._id}
              className="p-4 border border-gray-200 dark:border-dark-600 rounded-lg hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-white to-gray-50 dark:from-dark-700 dark:to-dark-800"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{cls.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{cls.code}</p>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400">
                  Year {cls.year}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <Users size={16} />
                  <span>{cls.students?.length || 0} Students</span>
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  Sem {cls.semester}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Attendance */}
      <Card title="Recent Attendance Sessions">
        <div className="space-y-3">
          {recentAttendance.map(record => (
            <div
              key={record._id}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700/50 rounded-lg"
            >
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">
                  {record.class?.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {format(new Date(record.date), 'MMM dd, yyyy')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {record.records?.length || 0} students
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">marked</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default TeacherHome

