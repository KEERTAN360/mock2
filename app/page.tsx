"use client"
import {
  Search,
  Menu,
  Home,
  MapPin,
  CreditCard,
  FileText,
  AlertTriangle,
  HelpCircle,
  MessageSquare,
  LogOut,
  X,
  Star,
  Settings,
  User,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function HomePage() {
  const router = useRouter()
  const [showSidePanel, setShowSidePanel] = useState(false)
  const [username, setUsername] = useState("")
  const [age, setAge] = useState("")
  const [travelType, setTravelType] = useState("")
  const [drinks, setDrinks] = useState(false)

  const mainTiles = [
    {
      icon: MapPin,
      label: "Tourist Spots",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
      href: "/tourist-spots",
      bgImage: "/beautiful-tourist-destinations-with-temples-and-mo.jpg",
    },
    {
      icon: CreditCard,
      label: "Pay",
      bgColor: "bg-gradient-to-br from-green-500 to-green-600",
      href: "/pay",
      bgImage: "/digital-payment-and-mobile-banking-interface.jpg",
    },
    {
      icon: FileText,
      label: "Documents",
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-600",
      href: "/documents",
      bgImage: "/official-documents-and-travel-papers.jpg",
    },
    {
      icon: AlertTriangle,
      label: "SOS",
      bgColor: "bg-gradient-to-br from-red-500 to-red-600",
      href: "/sos",
    },
    {
      icon: Settings,
      label: "Services",
      bgColor: "bg-gradient-to-br from-orange-500 to-orange-600",
      href: "/services",
      bgImage: "/travel-services-and-tour-guide-assistance.jpg",
    },
  ]

  const famousTourGuides = [
    { name: "Rajesh Kumar", image: "/professional-tour-guide-smiling.jpg" },
    { name: "Priya Sharma", image: "/female-tour-guide-with-traditional-dress.jpg" },
    { name: "Arjun Reddy", image: "/young-tour-guide-with-backpack.jpg" },
    { name: "Meera Nair", image: "/experienced-female-guide-with-hat.jpg" },
  ]

  const ourPicks = [
    { name: "Mysore Palace", image: "/mysore-palace-beautiful-architecture.jpg" },
    { name: "Coorg Hills", image: "/coorg-hills-green-landscape.jpg" },
    { name: "Hampi Ruins", image: "/hampi-ancient-ruins-historical.jpg" },
    { name: "Gokarna Beach", image: "/gokarna-beach-sunset-scenic.jpg" },
  ]

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    const storedUsername = localStorage.getItem("username")

    if (!isLoggedIn) {
      router.push("/login")
    } else if (storedUsername) {
      setUsername(storedUsername)
    }
  }, [router])

  const handleNavigation = (href?: string) => {
    if (href) {
      router.push(href)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("username")
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300 shadow-md"
              onClick={() => router.push("/profile")}
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
          <div>
            <p className="text-sm text-gray-600 font-medium">Hello, {username}</p>
            <h1 className="text-xl font-bold text-gray-900">Explore Karnataka</h1>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-700 bg-gray-100 border border-gray-300 rounded-xl hover:bg-gray-200 shadow-md"
          onClick={() => setShowSidePanel(true)}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {showSidePanel && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowSidePanel(false)} />
          <div className="fixed top-0 right-0 h-full w-80 bg-white border-l border-gray-200 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-semibold text-gray-900">Menu</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSidePanel(false)}
                  className="text-gray-700 hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <div className="space-y-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left p-4 h-auto text-gray-700 hover:bg-gray-100"
                >
                  <HelpCircle className="h-5 w-5 mr-3" />
                  <span>Need help?</span>
                </Button>

                <Button
                  variant="ghost"
                  className="w-full justify-start text-left p-4 h-auto text-gray-700 hover:bg-gray-100"
                >
                  <MessageSquare className="h-5 w-5 mr-3" />
                  <span>Feedback</span>
                </Button>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-left p-4 h-auto text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="pb-4 px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
          <Input
            placeholder="Find For spots"
            className="pl-10 bg-gray-50 border border-gray-300 rounded-full h-12 text-center text-gray-900 placeholder:text-gray-500 shadow-sm"
          />
        </div>
      </div>

      <div className="flex-1 pb-20">
        <div className="grid grid-cols-2 gap-4 mb-8 px-4">
          {mainTiles.map((tile, index) => (
            <div
              key={tile.label}
              onClick={() => handleNavigation(tile.href)}
              className={`
                relative p-6 h-32 flex flex-col items-center justify-center cursor-pointer
                rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2
                ${index === 0 ? "col-span-2" : ""}
                ${tile.bgColor}
                overflow-hidden group
              `}
            >
              {tile.bgImage && (
                <div
                  className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  style={{
                    backgroundImage: `url('${tile.bgImage}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              )}
              <div className="relative z-10 flex flex-col items-center group-hover:scale-110 transition-transform duration-300">
                <tile.icon className="h-8 w-8 mb-2 drop-shadow-lg text-white" />
                <span className="text-sm font-medium text-center font-semibold drop-shadow-lg text-white">
                  {tile.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-8 px-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Famous Tour Guides</h2>
          <div
            onClick={() => handleNavigation("/services")}
            className="flex gap-4 overflow-x-auto pb-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-4 shadow-md cursor-pointer hover:shadow-lg transition-all duration-300"
          >
            {famousTourGuides.map((guide, index) => (
              <div key={index} className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 shadow-md overflow-hidden border-2 border-white/30">
                  <img
                    src={guide.image || "/placeholder.svg"}
                    alt={guide.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8 px-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 shadow-md border border-blue-200">
              <Star className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Our Picks</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {ourPicks.map((place, index) => (
              <Card
                key={index}
                className="flex-shrink-0 w-40 rounded-3xl overflow-hidden bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
              >
                <img src={place.image || "/placeholder.svg"} alt={place.name} className="w-full h-32 object-cover" />
                <div className="p-4 h-24">
                  <h3 className="text-sm font-semibold text-gray-900 text-center mb-2">{place.name}</h3>
                  <div className="text-xs text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Open:</span>
                      <span className="font-medium text-green-600">9 AM - 6 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Entry:</span>
                      <span className="font-medium text-blue-600">₹50</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-8 px-4">
          <Button
            onClick={() => router.push("/about")}
            className="w-full p-6 h-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="flex flex-col items-center gap-2">
              <User className="h-8 w-8" />
              <h2 className="text-lg font-semibold">Tell us about yourself</h2>
              <p className="text-sm text-blue-100">Help us personalize your experience</p>
            </div>
          </Button>
        </div>

        <div className="px-4">
          <Card className="bg-white border border-gray-200 rounded-3xl p-8 text-center shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-2">ABOUT US</h2>
            <p className="text-gray-600 text-sm">
              Your trusted companion for exploring the beautiful destinations of Karnataka
            </p>
          </Card>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: "Home", active: true, href: "/" },
            { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
            { icon: CreditCard, label: "Pay", href: "/pay" },
            { icon: FileText, label: "Documents", href: "/documents" },
            { icon: AlertTriangle, label: "SOS", href: "/sos" },
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => handleNavigation(item.href)}
              className={`flex flex-col items-center gap-1 p-2 h-auto transition-all duration-300 rounded-xl ${
                item.active ? "text-white bg-blue-600 shadow-md" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          ))}
        </div>

        <div className="text-center mt-2 pb-2">
          <p className="text-xs text-gray-500">Made in Bangalore, India</p>
        </div>
      </div>
    </div>
  )
}
