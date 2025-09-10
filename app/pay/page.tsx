"use client"
import {
  Plus,
  Bitcoin,
  Building2,
  DollarSign,
  Menu,
  Home,
  MapPin,
  CreditCard,
  FileText,
  AlertTriangle,
  QrCode,
  Phone,
  PiIcon as UpiIcon,
  Car,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, Suspense, useEffect, useRef } from "react"

function PayPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showAddMoneyOptions, setShowAddMoneyOptions] = useState(false)
  const [showPayAnyoneOptions, setShowPayAnyoneOptions] = useState(false)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const addMoneyRef = useRef<HTMLDivElement>(null)
  const payAnyoneRef = useRef<HTMLDivElement>(null)

  const paymentType = searchParams.get("type")
  const appName = searchParams.get("app")
  const amount = searchParams.get("amount")
  const destination = searchParams.get("destination")
  const mode = searchParams.get("mode")

  const isTravelPayment = paymentType === "travel"

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addMoneyRef.current && !addMoneyRef.current.contains(event.target as Node)) {
        setShowAddMoneyOptions(false)
      }
      if (payAnyoneRef.current && !payAnyoneRef.current.contains(event.target as Node)) {
        setShowPayAnyoneOptions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleTravelPayment = () => {
    setPaymentProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      setPaymentProcessing(false)
      setPaymentSuccess(true)
      // Redirect back to home after success
      setTimeout(() => {
        router.push("/")
      }, 2000)
    }, 2000)
  }

  const transactions = [
    { id: 1, type: "Payment", amount: "-₹2,500", date: "Today", icon: DollarSign },
    { id: 2, type: "Received", amount: "+₹5,000", date: "Yesterday", icon: Plus },
    { id: 3, type: "Transfer", amount: "-₹1,200", date: "2 days ago", icon: Building2 },
  ]

  if (isTravelPayment) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center gap-4 p-4 pt-6 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-gray-800 text-center">Complete Payment</h1>
          </div>
          <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-xl">
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        <div className="px-4 pb-20">
          {paymentSuccess ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
              <p className="text-gray-600 text-center mb-4">
                Your {mode} booking with {appName} has been confirmed
              </p>
              <p className="text-sm text-gray-500">Redirecting to home...</p>
            </div>
          ) : (
            <>
              {/* Trip Summary */}
              <Card className="p-4 mb-6 bg-gradient-to-r from-blue-500 to-blue-600 border-0 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-white/20 rounded-full">
                    <Car className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{appName} Booking</h3>
                    <p className="text-sm text-blue-100">Trip to {destination}</p>
                  </div>
                </div>
                <div className="bg-white/10 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100">Total Amount:</span>
                    <span className="text-2xl font-bold text-white">{amount}</span>
                  </div>
                </div>
              </Card>

              {/* Payment Method */}
              <Card className="p-6 mb-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Method</h3>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-100">Wallet Balance</p>
                      <p className="text-2xl font-bold text-white">₹25,480</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <CreditCard className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* One-Click Payment */}
              <div className="space-y-4">
                <Button
                  onClick={handleTravelPayment}
                  disabled={paymentProcessing}
                  className="w-full h-16 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-2xl font-semibold text-lg shadow-lg"
                >
                  {paymentProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing Payment...
                    </div>
                  ) : (
                    <>
                      <CreditCard className="h-6 w-6 mr-2" />
                      Pay {amount} to {appName}
                    </>
                  )}
                </Button>

                <Button
                  onClick={() => router.back()}
                  variant="outline"
                  className="w-full h-12 rounded-2xl border-gray-300 text-gray-700 hover:bg-gray-50"
                  disabled={paymentProcessing}
                >
                  Cancel Booking
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
          <div className="flex justify-around items-center">
            {[
              { icon: Home, label: "Home", href: "/" },
              { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
              { icon: CreditCard, label: "Pay", active: true, href: "/pay" },
              { icon: FileText, label: "Documents", href: "/documents" },
              { icon: AlertTriangle, label: "SOS", href: "/sos" },
            ].map((item, index) => (
              <Button
                key={item.label}
                variant="ghost"
                onClick={() => item.href && router.push(item.href)}
                className={`flex flex-col items-center gap-1 p-2 h-auto transition-all duration-300 rounded-xl ${
                  item.active
                    ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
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

  return (
    <div className="min-h-screen bg-white">
      <div className="flex items-center gap-4 p-4 pt-6 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-gray-800 text-center">Wallet</h1>
        </div>
        <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-xl">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {/* Profile Section */}
      <div className="px-4 mb-6 pb-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 border-2 border-gray-200"></div>
          <div>
            <h2 className="font-semibold text-gray-800">John Doe</h2>
            <p className="text-sm text-gray-600">Premium Member</p>
          </div>
        </div>

        {/* Balance Card */}
        <Card className="p-6 text-center bg-gradient-to-r from-blue-500 to-blue-600 border-0 rounded-2xl shadow-lg">
          <p className="text-sm text-blue-100 mb-2">Total Balance</p>
          <h3 className="text-4xl font-bold text-white mb-6">₹25,480</h3>

          <div className="space-y-3" ref={addMoneyRef}>
            {/* Add Money Button */}
            <Button
              onClick={() => {
                setShowAddMoneyOptions(!showAddMoneyOptions)
                setShowPayAnyoneOptions(false)
              }}
              className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold text-lg shadow-lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Money
            </Button>

            {showAddMoneyOptions && (
              <Card className="mt-4 p-4 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Add Money Options</h3>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 border-0 text-white hover:from-orange-600 hover:to-orange-700 shadow-md"
                  >
                    <Bitcoin className="h-6 w-6 mb-1 text-white" />
                    <span className="text-xs">Crypto</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 border-0 text-white hover:from-blue-600 hover:to-blue-700 shadow-md"
                  >
                    <Building2 className="h-6 w-6 mb-1 text-white" />
                    <span className="text-xs">Bank</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center rounded-xl bg-gradient-to-r from-green-500 to-green-600 border-0 text-white hover:from-green-600 hover:to-green-700 shadow-md"
                  >
                    <DollarSign className="h-6 w-6 mb-1 text-white" />
                    <span className="text-xs">Forex</span>
                  </Button>
                </div>

                <div>
                  <Input
                    placeholder="Enter amount to add"
                    className="w-full h-12 rounded-xl text-center text-lg font-semibold mb-3 border-gray-300"
                  />
                  <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold">
                    Add to Wallet
                  </Button>
                </div>
              </Card>
            )}
          </div>

          <div className="mt-3" ref={payAnyoneRef}>
            {/* Pay Anyone Button */}
            <Button
              onClick={() => {
                setShowPayAnyoneOptions(!showPayAnyoneOptions)
                setShowAddMoneyOptions(false)
              }}
              className="w-full h-14 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-semibold text-lg shadow-lg"
            >
              <QrCode className="h-5 w-5 mr-2" />
              Pay Anyone
            </Button>

            {showPayAnyoneOptions && (
              <Card className="mt-4 p-4 rounded-2xl bg-white border border-gray-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Pay Anyone</h3>

                <div className="space-y-3 mb-4">
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 border-0 text-white hover:from-blue-600 hover:to-blue-700 shadow-md"
                  >
                    <QrCode className="h-5 w-5 mr-3 text-white" />
                    <span className="flex-1 text-left">Scan QR Code</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start rounded-xl bg-gradient-to-r from-green-500 to-green-600 border-0 text-white hover:from-green-600 hover:to-green-700 shadow-md"
                  >
                    <Phone className="h-5 w-5 mr-3 text-white" />
                    <span className="flex-1 text-left">Pay by Phone Number</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 border-0 text-white hover:from-purple-600 hover:to-purple-700 shadow-md"
                  >
                    <UpiIcon className="h-5 w-5 mr-3 text-white" />
                    <span className="flex-1 text-left">Pay by UPI ID</span>
                  </Button>
                </div>

                <div>
                  <Input
                    placeholder="Enter amount to pay"
                    className="w-full h-12 rounded-xl text-center text-lg font-semibold mb-3 border-gray-300"
                  />
                  <Button className="w-full h-12 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold">
                    Send Payment
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </Card>

        {/* Payment Options */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <Card className="p-4 text-center rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 border-0 hover:from-orange-600 hover:to-orange-700 transition-all cursor-pointer shadow-md">
            <Bitcoin className="h-8 w-8 mx-auto mb-2 text-white" />
            <p className="text-xs font-medium text-white">Crypto</p>
          </Card>

          <Card className="p-4 text-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 border-0 hover:from-blue-600 hover:to-blue-700 transition-all cursor-pointer shadow-md">
            <Building2 className="h-8 w-8 mx-auto mb-2 text-white" />
            <p className="text-xs font-medium text-white">Bank</p>
          </Card>

          <Card className="p-4 text-center rounded-xl bg-gradient-to-r from-green-500 to-green-600 border-0 hover:from-green-600 hover:to-green-700 transition-all cursor-pointer shadow-md">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-white" />
            <p className="text-xs font-medium text-white">Forex</p>
          </Card>
        </div>

        {/* Transaction History */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="p-4 rounded-xl bg-white border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <transaction.icon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.type}</p>
                      <p className="text-sm text-gray-600">{transaction.date}</p>
                    </div>
                  </div>
                  <p
                    className={`font-semibold ${transaction.amount.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                  >
                    {transaction.amount}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: "Home", href: "/" },
            { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
            { icon: CreditCard, label: "Pay", active: true, href: "/pay" },
            { icon: FileText, label: "Documents", href: "/documents" },
            { icon: AlertTriangle, label: "SOS", href: "/sos" },
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => item.href && router.push(item.href)}
              className={`flex flex-col items-center gap-1 p-2 h-auto transition-all duration-300 rounded-xl ${
                item.active
                  ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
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

export default function PayPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PayPageContent />
    </Suspense>
  )
}
