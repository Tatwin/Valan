import { useState, useEffect } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { BarChart3, Calendar, Users, QrCode } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import TeacherHome from '../components/teacher/TeacherHome'
import MarkAttendance from '../components/teacher/MarkAttendance'
import AttendanceHistory from '../components/teacher/AttendanceHistory'
import QRAttendance from '../components/teacher/QRAttendance'

const TeacherDashboard = () => {
  const { user } = useAuth()

  const navItems = [
    { path: '', label: 'Dashboard', icon: BarChart3 },
    { path: 'mark-attendance', label: 'Mark Attendance', icon: Calendar },
    { path: 'history', label: 'History', icon: Users },
    { path: 'qr-attendance', label: 'QR Attendance', icon: QrCode }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 dark:from-blue-600/10 dark:to-cyan-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/2 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 dark:from-indigo-600/10 dark:to-purple-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <Navbar title="Teacher Dashboard" />
      
      <div className="flex relative">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl min-h-[calc(100vh-64px)] shadow-xl border-r border-gray-200/50 dark:border-gray-700/50">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={`/teacher/${item.path}`}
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
            <Route index element={<TeacherHome />} />
            <Route path="mark-attendance" element={<MarkAttendance />} />
            <Route path="history" element={<AttendanceHistory />} />
            <Route path="qr-attendance" element={<QRAttendance />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default TeacherDashboard

