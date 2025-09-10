"use client"
import { AlertTriangle, Phone, MapPin, Camera, Menu, Home, CreditCard, FileText, BookOpen, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useState, useEffect, useRef } from "react"

export default function SOSPage() {
  const router = useRouter()
  const [isSOSActive, setIsSOSActive] = useState(false)
  const [holdTimer, setHoldTimer] = useState(0)
  const [isHolding, setIsHolding] = useState(false)
  const holdIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleSOSPress = () => {
    setIsSOSActive(true)
    setTimeout(() => {
      setIsSOSActive(false)
    }, 3000)
  }

  const handleSOSMouseDown = () => {
    setIsHolding(true)
    setHoldTimer(0)

    holdIntervalRef.current = setInterval(() => {
      setHoldTimer((prev) => {
        if (prev >= 5) {
          handleSOSPress()
          clearInterval(holdIntervalRef.current!)
          setIsHolding(false)
          return 0
        }
        return prev + 0.1
      })
    }, 100)
  }

  const handleSOSMouseUp = () => {
    setIsHolding(false)
    setHoldTimer(0)
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current)
    }
  }

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) {
        clearInterval(holdIntervalRef.current)
      }
      if (holdTimeoutRef.current) {
        clearTimeout(holdTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <div className="flex items-center gap-4 p-4 pt-6">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-gray-800 text-center">Emergency SOS</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-600 bg-gray-100 border border-gray-200 rounded-xl hover:bg-gray-200 transition-all duration-300"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      <div className="px-4 pb-20 flex flex-col items-center">
        <div className="text-center mb-4">
          <p className="text-sm text-gray-600">Hold SOS button for 5 seconds to activate</p>
        </div>

        <div className="flex-1 flex items-center justify-center my-12 relative">
          <div className="relative">
            <Button
              onMouseDown={handleSOSMouseDown}
              onMouseUp={handleSOSMouseUp}
              onMouseLeave={handleSOSMouseUp}
              onTouchStart={handleSOSMouseDown}
              onTouchEnd={handleSOSMouseUp}
              className={`w-64 h-64 rounded-full text-white font-bold text-2xl transition-all duration-300 transform relative overflow-hidden border-4 ${
                isSOSActive
                  ? "bg-gradient-to-br from-red-500 to-red-600 scale-110 animate-pulse border-red-300"
                  : "bg-gradient-to-br from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 hover:scale-105 border-red-200"
              }`}
              style={{
                boxShadow: isSOSActive ? "0 8px 32px rgba(239, 68, 68, 0.4)" : "0 4px 20px rgba(239, 68, 68, 0.3)",
              }}
            >
              {isHolding && (
                <div className="absolute inset-2">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 240 240">
                    <circle cx="120" cy="120" r="115" stroke="rgba(255,255,255,0.3)" strokeWidth="6" fill="none" />
                    <circle
                      cx="120"
                      cy="120"
                      r="115"
                      stroke="white"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 115}`}
                      strokeDashoffset={`${2 * Math.PI * 115 * (1 - holdTimer / 5)}`}
                      className="transition-all duration-100 ease-linear"
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(255,255,255,0.8))",
                      }}
                    />
                  </svg>
                </div>
              )}

              <div className="flex flex-col items-center relative z-10">
                <AlertTriangle className="h-16 w-16 mb-4" />
                <span>SOS</span>
                {isSOSActive && <div className="text-sm mt-2 animate-pulse">ACTIVATED</div>}
              </div>
            </Button>
          </div>
        </div>

        {isSOSActive && (
          <Card className="w-full p-4 mb-6 bg-red-50 border-red-200 rounded-2xl">
            <div className="text-center text-red-700">
              <Camera className="h-6 w-6 mx-auto mb-2" />
              <p className="font-semibold">Emergency Activated</p>
              <p className="text-sm">Location shared • Cameras recording</p>
            </div>
          </Card>
        )}

        <div className="w-full grid grid-cols-1 gap-4">
          <Card
            className="p-6 h-20 flex items-center justify-center cursor-pointer
              rounded-2xl text-white bg-gradient-to-r from-blue-500 to-blue-600 border-0
              shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Phone className="h-6 w-6 mr-4 text-white" />
            <span className="text-lg font-semibold text-center text-white">File E-FIR</span>
          </Card>

          <Card
            className="p-6 h-20 flex items-center justify-center cursor-pointer
              rounded-2xl text-white bg-gradient-to-r from-orange-500 to-orange-600 border-0
              shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Radio className="h-6 w-6 mr-4 text-white" />
            <span className="text-lg font-semibold text-center text-white">Disaster Signals</span>
          </Card>

          <Card
            className="p-6 h-20 flex items-center justify-center cursor-pointer
              rounded-2xl text-white bg-gradient-to-r from-green-500 to-green-600 border-0
              shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <MapPin className="h-6 w-6 mr-4 text-white" />
            <span className="text-lg font-semibold text-center text-white">Nearest Emergency Center</span>
          </Card>
        </div>

        <Card className="w-full mt-6 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Emergency Contacts</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Police</span>
              <span className="font-semibold text-blue-600">100</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Ambulance</span>
              <span className="font-semibold text-red-600">108</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Fire Brigade</span>
              <span className="font-semibold text-orange-600">101</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tourist Helpline</span>
              <span className="font-semibold text-green-600">1363</span>
            </div>
          </div>
        </Card>

        <Card
          onClick={() => router.push("/travel-history")}
          className="w-full mt-6 p-6 cursor-pointer
            rounded-2xl text-white bg-gradient-to-r from-purple-500 to-purple-600 border-0
            shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center justify-center gap-3">
            <BookOpen className="h-6 w-6 text-white" />
            <span className="text-lg font-semibold text-center text-white">View Travel Log & History</span>
          </div>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: "Home", href: "/" },
            { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
            { icon: CreditCard, label: "Pay", href: "/pay" },
            { icon: FileText, label: "Documents", href: "/documents" },
            { icon: AlertTriangle, label: "SOS", active: true, href: "/sos" },
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => item.href && router.push(item.href)}
              className={`flex flex-col items-center gap-1 p-2 h-auto transition-all duration-300 rounded-xl ${
                item.active ? "text-blue-600 bg-blue-50" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.icon && <item.icon className="h-5 w-5" />}
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>

        <div className="text-center mt-2 pb-2">
          <p className="text-xs text-gray-400">Made in Bangalore, India</p>
        </div>
      </div>
    </div>
  )
}
