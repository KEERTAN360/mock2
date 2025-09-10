"use client"
import { FileText, Shield, Plane, Menu, Home, MapPin, CreditCard, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function DocumentsPage() {
  const router = useRouter()

  const documentCategories = [
    {
      icon: FileText,
      label: "Government Documents",
      bgColor: "from-blue-500 to-blue-600",
    },
    {
      icon: Shield,
      label: "Insurance",
      bgColor: "from-green-500 to-green-600",
    },
    {
      icon: Plane,
      label: "Import Insurance",
      bgColor: "from-purple-500 to-purple-600",
    },
  ]

  const insuranceRecommendations = [
    { name: "Travel Insurance", icon: "🛡️", provider: "HDFC ERGO" },
    { name: "Health Insurance", icon: "🏥", provider: "Star Health" },
    { name: "Vehicle Insurance", icon: "🚗", provider: "ICICI Lombard" },
    { name: "Life Insurance", icon: "❤️", provider: "LIC India" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="flex items-center gap-4 p-4 pt-6 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-gray-800 text-center">Documents</h1>
        </div>
        <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-xl">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      <div className="px-4 pb-20">
        {/* Document Categories */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          {documentCategories.map((category, index) => (
            <Card
              key={category.label}
              className={`p-6 h-24 flex items-center justify-center cursor-pointer
                rounded-2xl text-white bg-gradient-to-r ${category.bgColor}
                shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0`}
            >
              <category.icon className="h-8 w-8 mr-4 text-white" />
              <span className="text-lg font-semibold text-center text-white">{category.label}</span>
            </Card>
          ))}
        </div>

        {/* Insurance Recommendations */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Insurance Recommendations</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {insuranceRecommendations.map((insurance, index) => (
              <Card
                key={index}
                className="flex-shrink-0 w-48 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200"
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{insurance.icon}</div>
                  <h3 className="font-semibold text-gray-800 mb-1">{insurance.name}</h3>
                  <p className="text-sm text-gray-600">{insurance.provider}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Secure Storage Info */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200 shadow-sm">
          <div className="text-center">
            <Shield className="h-12 w-12 mx-auto mb-4 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Blockchain Secured</h3>
            <p className="text-sm text-gray-600">
              Your documents are encrypted and stored securely using blockchain technology
            </p>
          </div>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: "Home", href: "/" },
            { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
            { icon: CreditCard, label: "Pay", href: "/pay" },
            { icon: FileText, label: "Documents", active: true, href: "/documents" },
            { icon: AlertTriangle, label: "SOS", href: "/sos" },
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => item.href && router.push(item.href)}
              className={`flex flex-col items-center gap-1 p-2 h-auto rounded-xl transition-all duration-300 ${
                item.active
                  ? "text-white bg-gradient-to-r from-purple-500 to-purple-600 shadow-md"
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
