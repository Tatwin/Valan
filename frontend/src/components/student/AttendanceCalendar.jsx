import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Card from '../Card'
import { attendanceService } from '../../services/attendanceService'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const AttendanceCalendar = () => {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [attendanceMap, setAttendanceMap] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAttendance()
  }, [])

  const fetchAttendance = async () => {
    try {
      const response = await attendanceService.getStudentAttendanceSummary(user._id)
      setSummary(response.data)

      // Create a map of dates to attendance status
      const map = {}
      response.data.records.forEach(record => {
        const dateKey = format(new Date(record.date), 'yyyy-MM-dd')
        map[dateKey] = record.status
      })
      setAttendanceMap(map)
    } catch (error) {
      toast.error('Failed to fetch attendance')
    } finally {
      setLoading(false)
    }
  }

  const getTileClassName = ({ date, view }) => {
    if (view === 'month') {
      const dateKey = format(date, 'yyyy-MM-dd')
      const status = attendanceMap[dateKey]
      
      if (status === 'present') return 'bg-green-200 dark:bg-green-800'
      if (status === 'absent') return 'bg-red-200 dark:bg-red-800'
      if (status === 'late') return 'bg-yellow-200 dark:bg-yellow-800'
      if (status === 'excused') return 'bg-blue-200 dark:bg-blue-800'
    }
    return ''
  }

  const getSelectedDateRecord = () => {
    const dateKey = format(selectedDate, 'yyyy-MM-dd')
    return summary?.records.find(record => format(new Date(record.date), 'yyyy-MM-dd') === dateKey)
  }

  const selectedRecord = getSelectedDateRecord()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance Calendar</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <div className="calendar-container">
            <style>{`
              .calendar-container .react-calendar {
                width: 100%;
                border: none;
                border-radius: 12px;
                font-family: 'Inter', sans-serif;
                background: transparent;
              }
              
              .calendar-container .react-calendar__tile {
                padding: 20px 10px;
                border-radius: 8px;
                margin: 2px;
                transition: all 0.3s ease;
              }
              
              .calendar-container .react-calendar__tile:hover {
                transform: scale(1.05);
              }
              
              .calendar-container .react-calendar__tile--active {
                background: #0ea5e9 !important;
                color: white !important;
                font-weight: bold;
              }
              
              .calendar-container .react-calendar__tile--now {
                background: #e0f2fe;
              }
              
              .dark .calendar-container .react-calendar__tile--now {
                background: #0c4a6e;
              }
              
              .calendar-container .react-calendar__navigation button {
                font-size: 1.1rem;
                font-weight: 600;
                color: #1f2937;
                min-width: 44px;
                padding: 10px;
              }
              
              .dark .calendar-container .react-calendar__navigation button {
                color: #f3f4f6;
              }
              
              .calendar-container .react-calendar__navigation button:hover {
                background: #f3f4f6;
                border-radius: 8px;
              }
              
              .dark .calendar-container .react-calendar__navigation button:hover {
                background: #374151;
              }
              
              .calendar-container .react-calendar__month-view__weekdays {
                font-weight: 600;
                font-size: 0.875rem;
                color: #6b7280;
                text-transform: uppercase;
              }
              
              .dark .calendar-container .react-calendar__month-view__weekdays {
                color: #9ca3af;
              }
            `}</style>
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileClassName={getTileClassName}
            />
          </div>
        </Card>

        {/* Legend and Details */}
        <div className="space-y-6">
          <Card title="Legend">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-200 dark:bg-green-800 rounded border-2 border-green-500"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Present</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-200 dark:bg-red-800 rounded border-2 border-red-500"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Absent</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-yellow-200 dark:bg-yellow-800 rounded border-2 border-yellow-500"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Late</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-200 dark:bg-blue-800 rounded border-2 border-blue-500"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Excused</span>
              </div>
            </div>
          </Card>

          <Card title="Selected Date">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {format(selectedDate, 'MMMM dd, yyyy')}
                </p>
              </div>

              {selectedRecord ? (
                <>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Class</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedRecord.class?.name || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white mt-1 ${
                      selectedRecord.status === 'present' ? 'bg-green-500' :
                      selectedRecord.status === 'absent' ? 'bg-red-500' :
                      selectedRecord.status === 'late' ? 'bg-yellow-500' :
                      'bg-blue-500'
                    }`}>
                      {selectedRecord.status}
                    </span>
                  </div>
                  {selectedRecord.remarks && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Remarks</p>
                      <p className="text-sm text-gray-900 dark:text-white">
                        {selectedRecord.remarks}
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    No attendance record for this date
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Monthly Summary */}
      <Card title="Monthly Summary">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {summary?.summary.present || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Present Days</p>
          </div>
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              {summary?.summary.absent || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Absent Days</p>
          </div>
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center">
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {summary?.summary.late || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Late Days</p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {summary?.summary.attendancePercentage || 0}%
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Overall %</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AttendanceCalendar

