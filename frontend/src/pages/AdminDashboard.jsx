import { useState, useEffect } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import { Users, GraduationCap, BookOpen, BarChart3, UserPlus, School } from 'lucide-react'
import { userService } from '../services/userService'
import { classService } from '../services/classService'
import { attendanceService } from '../services/attendanceService'
import ManageTeachers from '../components/admin/ManageTeachers'
import ManageStudents from '../components/admin/ManageStudents'
import ManageClasses from '../components/admin/ManageClasses'
import AttendanceReports from '../components/admin/AttendanceReports'
import Dashboard from '../components/admin/Dashboard'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    averageAttendance: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [students, teachers, classes] = await Promise.all([
        userService.getUsers({ role: 'student' }),
        userService.getUsers({ role: 'teacher' }),
        classService.getClasses()
      ])

      setStats({
        totalStudents: students.count,
        totalTeachers: teachers.count,
        totalClasses: classes.count,
        averageAttendance: 85 // This would be calculated from actual attendance data
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const navItems = [
    { path: '', label: 'Dashboard', icon: BarChart3 },
    { path: 'teachers', label: 'Teachers', icon: Users },
    { path: 'students', label: 'Students', icon: GraduationCap },
    { path: 'classes', label: 'Classes', icon: BookOpen },
    { path: 'reports', label: 'Reports', icon: School }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 dark:from-purple-600/10 dark:to-pink-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -left-40 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 dark:from-blue-600/10 dark:to-cyan-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <Navbar title="Admin Dashboard" />
      
      <div className="flex relative">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl min-h-[calc(100vh-64px)] shadow-xl border-r border-gray-200/50 dark:border-gray-700/50">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={`/admin/${item.path}`}
                end={item.path === ''}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Routes>
            <Route index element={<Dashboard stats={stats} />} />
            <Route path="teachers" element={<ManageTeachers />} />
            <Route path="students" element={<ManageStudents />} />
            <Route path="classes" element={<ManageClasses />} />
            <Route path="reports" element={<AttendanceReports />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard

