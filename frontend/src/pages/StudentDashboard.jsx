import { useState, useEffect } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { BarChart3, Calendar as CalendarIcon, QrCode, FileText } from 'lucide-react'
import StudentHome from '../components/student/StudentHome'
import MyAttendance from '../components/student/MyAttendance'
import ScanQR from '../components/student/ScanQR'
import AttendanceCalendar from '../components/student/AttendanceCalendar'

const StudentDashboard = () => {
  const navItems = [
    { path: '', label: 'Dashboard', icon: BarChart3 },
    { path: 'attendance', label: 'My Attendance', icon: FileText },
    { path: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { path: 'scan-qr', label: 'Scan QR', icon: QrCode }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-0 w-96 h-96 bg-gradient-to-br from-green-400/10 to-emerald-400/10 dark:from-green-600/10 dark:to-emerald-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-400/10 to-cyan-400/10 dark:from-teal-600/10 dark:to-cyan-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <Navbar title="Student Dashboard" />
      
      <div className="flex relative">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl min-h-[calc(100vh-64px)] shadow-xl border-r border-gray-200/50 dark:border-gray-700/50">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={`/student/${item.path}`}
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
            <Route index element={<StudentHome />} />
            <Route path="attendance" element={<MyAttendance />} />
            <Route path="calendar" element={<AttendanceCalendar />} />
            <Route path="scan-qr" element={<ScanQR />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default StudentDashboard

