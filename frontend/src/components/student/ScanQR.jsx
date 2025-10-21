import { useState } from 'react'
import Card from '../Card'
import Button from '../Button'
import { attendanceService } from '../../services/attendanceService'
import { QrCode, Camera, CheckCircle } from 'lucide-react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import { useEffect } from 'react'
import toast from 'react-hot-toast'

const ScanQR = () => {
  const [scanning, setScanning] = useState(false)
  const [scanner, setScanner] = useState(null)
  const [success, setSuccess] = useState(false)
  const [scannedData, setScannedData] = useState(null)

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.clear()
      }
    }
  }, [scanner])

  const startScanning = () => {
    setScanning(true)
    setSuccess(false)

    const html5QrcodeScanner = new Html5QrcodeScanner(
      "qr-reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      },
      false
    )

    html5QrcodeScanner.render(onScanSuccess, onScanFailure)
    setScanner(html5QrcodeScanner)
  }

  const onScanSuccess = async (decodedText) => {
    try {
      // Parse QR data
      const qrData = decodedText

      // Mark attendance
      const response = await attendanceService.scanQRCode(qrData)
      
      setSuccess(true)
      setScannedData(response.data)
      toast.success('Attendance marked successfully!')

      // Stop scanning
      if (scanner) {
        scanner.clear()
        setScanner(null)
      }
      setScanning(false)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to mark attendance')
      if (scanner) {
        scanner.clear()
        setScanner(null)
      }
      setScanning(false)
    }
  }

  const onScanFailure = (error) => {
    // Ignore scanning errors - they happen frequently during scanning
  }

  const stopScanning = () => {
    if (scanner) {
      scanner.clear()
      setScanner(null)
    }
    setScanning(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Scan QR Code</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner */}
        <Card title="QR Scanner">
          {!scanning && !success && (
            <div className="text-center py-12">
              <div className="w-32 h-32 bg-gray-100 dark:bg-dark-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <QrCode size={64} className="text-gray-400" />
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Click the button below to start scanning
              </p>
              <Button
                variant="primary"
                icon={Camera}
                onClick={startScanning}
                size="lg"
              >
                Start Scanning
              </Button>
            </div>
          )}

          {scanning && (
            <div className="space-y-4">
              <div id="qr-reader" className="rounded-lg overflow-hidden"></div>
              <Button
                variant="danger"
                onClick={stopScanning}
                className="w-full"
              >
                Stop Scanning
              </Button>
            </div>
          )}

          {success && (
            <div className="text-center py-12">
              <div className="w-32 h-32 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={64} className="text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Success!
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Your attendance has been marked
              </p>
              <Button
                variant="primary"
                onClick={() => {
                  setSuccess(false)
                  setScannedData(null)
                }}
              >
                Scan Another
              </Button>
            </div>
          )}
        </Card>

        {/* Instructions */}
        <Card title="How to Use">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Start Scanner</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Click the "Start Scanning" button to activate your camera
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Allow Camera Access</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Grant permission when your browser asks for camera access
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Scan QR Code</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Point your camera at the QR code displayed by your teacher
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">Done!</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Your attendance will be marked automatically once the QR code is detected
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Tip:</strong> Make sure you have good lighting and hold your device steady for better scanning results.
              </p>
            </div>

            <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-500">
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                <strong>Note:</strong> QR codes expire after 15 minutes for security purposes.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ScanQR

