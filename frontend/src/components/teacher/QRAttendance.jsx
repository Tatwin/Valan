import { useState, useEffect } from 'react'
import Card from '../Card'
import Button from '../Button'
import { classService } from '../../services/classService'
import { attendanceService } from '../../services/attendanceService'
import { QrCode, Calendar, RefreshCw } from 'lucide-react'
import QRCode from 'react-qr-code'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const QRAttendance = () => {
  const [classes, setClasses] = useState([])
  const [selectedClass, setSelectedClass] = useState('')
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [qrData, setQrData] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchClasses()
  }, [])

  useEffect(() => {
    if (qrData && qrData.expiryTime) {
      const interval = setInterval(() => {
        const now = new Date().getTime()
        const expiry = new Date(qrData.expiryTime).getTime()
        const remaining = Math.max(0, Math.floor((expiry - now) / 1000))
        
        setTimeLeft(remaining)
        
        if (remaining === 0) {
          setQrData(null)
          toast.error('QR code expired')
        }
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [qrData])

  const fetchClasses = async () => {
    try {
      const response = await classService.getClasses()
      setClasses(response.data)
    } catch (error) {
      toast.error('Failed to fetch classes')
    }
  }

  const generateQR = async () => {
    if (!selectedClass) {
      toast.error('Please select a class')
      return
    }

    setLoading(true)
    try {
      const response = await attendanceService.generateQRCode(selectedClass, date)
      setQrData(response.data)
      toast.success('QR code generated successfully')
    } catch (error) {
      toast.error('Failed to generate QR code')
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">QR Code Attendance</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration */}
        <Card title="Generate QR Code">
          <div className="space-y-4">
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
                Date *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <Button
              variant="primary"
              icon={qrData ? RefreshCw : QrCode}
              onClick={generateQR}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Generating...' : qrData ? 'Regenerate QR Code' : 'Generate QR Code'}
            </Button>

            {qrData && (
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  ℹ️ Students can scan this QR code to mark their attendance. The QR code will expire in 15 minutes.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* QR Display */}
        <Card title="QR Code Display">
          {qrData ? (
            <div className="space-y-6">
              <div className="flex justify-center p-6 bg-white rounded-lg">
                <QRCode
                  value={JSON.stringify(qrData.attendanceData)}
                  size={256}
                  level="H"
                />
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Time Remaining</p>
                <p className={`text-4xl font-bold ${
                  timeLeft > 300 ? 'text-green-600' :
                  timeLeft > 120 ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {formatTime(timeLeft)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Valid until {format(new Date(qrData.expiryTime), 'hh:mm a')}
                </p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-dark-700/50 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Session Info</h4>
                <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <p><span className="font-medium">Class:</span> {classes.find(c => c._id === selectedClass)?.name}</p>
                  <p><span className="font-medium">Date:</span> {format(new Date(date), 'MMMM dd, yyyy')}</p>
                  <p><span className="font-medium">Code:</span> {classes.find(c => c._id === selectedClass)?.code}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-32 h-32 bg-gray-100 dark:bg-dark-700 rounded-2xl flex items-center justify-center mb-4">
                <QrCode size={64} className="text-gray-400" />
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Generate a QR code to start taking attendance
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Instructions */}
      <Card title="How It Works">
        <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              1
            </span>
            <p>Select the class and date for which you want to take attendance</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              2
            </span>
            <p>Click "Generate QR Code" to create a unique QR code</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              3
            </span>
            <p>Display the QR code on the projector or your screen</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              4
            </span>
            <p>Students scan the QR code using their mobile devices to mark attendance</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              5
            </span>
            <p>The QR code expires after 15 minutes for security</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default QRAttendance

