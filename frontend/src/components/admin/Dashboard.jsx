import { useState, useEffect } from 'react'
import StatCard from '../StatCard'
import Card from '../Card'
import { Users, GraduationCap, BookOpen, TrendingUp, Calendar, Award } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { attendanceService } from '../../services/attendanceService'
import { format } from 'date-fns'

const Dashboard = ({ stats }) => {
  const [recentActivity, setRecentActivity] = useState([])
  const [chartData, setChartData] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const attendance = await attendanceService.getAttendanceRecords({})
      
      // Prepare chart data
      const last7Days = []
      for (let i = 6; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        last7Days.push({
          date: format(date, 'MMM dd'),
          attendance: Math.floor(Math.random() * 20) + 80 // Mock data
        })
      }
      setChartData(last7Days)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    }
  }

  const departmentData = [
    { name: 'Computer Science', value: 45, color: '#0ea5e9' },
    { name: 'Mathematics', value: 25, color: '#8b5cf6' },
    { name: 'Physics', value: 20, color: '#10b981' },
    { name: 'Chemistry', value: 10, color: '#f59e0b' }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={stats.totalStudents}
          icon={GraduationCap}
          color="primary"
          subtitle="Active students"
        />
        <StatCard
          title="Total Teachers"
          value={stats.totalTeachers}
          icon={Users}
          color="success"
          subtitle="Teaching staff"
        />
        <StatCard
          title="Total Classes"
          value={stats.totalClasses}
          icon={BookOpen}
          color="warning"
          subtitle="Active classes"
        />
        <StatCard
          title="Avg Attendance"
          value={`${stats.averageAttendance}%`}
          icon={TrendingUp}
          color="info"
          trend={2.5}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend */}
        <Card title="Attendance Trend (Last 7 Days)">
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

        {/* Department Distribution */}
        <Card title="Students by Department">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Quick Actions" className="lg:col-span-1">
          <div className="space-y-3">
            <button className="w-full px-4 py-3 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors text-left font-medium">
              Add New Student
            </button>
            <button className="w-full px-4 py-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-left font-medium">
              Add New Teacher
            </button>
            <button className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-left font-medium">
              Create New Class
            </button>
            <button className="w-full px-4 py-3 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors text-left font-medium">
              Generate Report
            </button>
          </div>
        </Card>

        <Card title="System Overview" className="lg:col-span-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">156</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Active Students</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">12</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Active Teachers</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">24</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Classes Today</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">92%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Today's Rate</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

