"use client"

import {
  Search,
  Menu,
  MapPin,
  AlertTriangle,
  Star,
  UtensilsCrossed,
  Compass,
  Coffee,
  Hotel,
  Calendar,
  Activity,
  Heart,
  AlertCircle,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import BottomNavigation from "@/components/bottom-navigation"

const GoogleMap = () => {
  const [map, setMap] = useState<any>(null)
  const [places, setPlaces] = useState<any[]>([])

  useEffect(() => {
    const initMap = () => {
      if (typeof window !== "undefined" && (window as any).google) {
        const mapInstance = new (window as any).google.maps.Map(document.getElementById("map"), {
          center: { lat: 12.9716, lng: 77.5946 }, // Bangalore coordinates
          zoom: 10,
          styles: [
            {
              featureType: "poi.attraction",
              elementType: "geometry",
              stylers: [{ color: "#3b82f6" }],
            },
          ],
        })

        const service = new (window as any).google.maps.places.PlacesService(mapInstance)

        // Search for tourist attractions in Karnataka
        const request = {
          location: { lat: 12.9716, lng: 77.5946 },
          radius: 50000,
          type: "tourist_attraction",
        }

        service.nearbySearch(request, (results: any[], status: any) => {
          if (status === (window as any).google.maps.places.PlacesServiceStatus.OK && results) {
            setPlaces(results.slice(0, 10))

            results.slice(0, 10).forEach((place: any) => {
              const marker = new (window as any).google.maps.Marker({
                position: place.geometry.location,
                map: mapInstance,
                title: place.name,
                icon: {
                  url:
                    "data:image/svg+xml;base64," +
                    btoa(`
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="2"/>
                      <circle cx="12" cy="12" r="3" fill="#ffffff"/>
                    </svg>
                  `),
                  scaledSize: new (window as any).google.maps.Size(24, 24),
                },
              })

              const infoWindow = new (window as any).google.maps.InfoWindow({
                content: `
                  <div style="padding: 8px;">
                    <h3 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold;">${place.name}</h3>
                    <p style="margin: 0; font-size: 12px; color: #666;">${place.vicinity}</p>
                    <div style="display: flex; align-items: center; margin-top: 4px;">
                      <span style="color: #f59e0b;">★</span>
                      <span style="margin-left: 4px; font-size: 12px;">${place.rating || "N/A"}</span>
                    </div>
                  </div>
                `,
              })

              marker.addListener("click", () => {
                infoWindow.open(mapInstance, marker)
              })
            })
          }
        })

        setMap(mapInstance)
      }
    }

    // Load Google Maps API
    if (!(window as any).google) {
      const script = document.createElement("script")
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyA0Zd7rDC2d0JlmkDdd3V_6Hp53PfkbeV4&libraries=places&callback=initMap`
      script.async = true
      script.defer = true
      ;(window as any).initMap = initMap
      document.head.appendChild(script)
    } else {
      initMap()
    }
  }, [])

  return (
    <div className="w-full h-full">
      <div id="map" className="w-full h-full rounded-2xl"></div>
    </div>
  )
}

export default function TouristSpotsPage() {
  const router = useRouter()

  const categories = [
    { icon: Hotel, label: "Stays", color: "from-blue-400 to-blue-600", href: "/stays" },
    { icon: UtensilsCrossed, label: "Restaurants", color: "from-green-400 to-green-600" },
    { icon: Coffee, label: "Cafes", color: "from-amber-400 to-amber-600" },
    { icon: Calendar, label: "Events", color: "from-pink-400 to-pink-600" },
    { icon: Activity, label: "Activities", color: "from-orange-400 to-orange-600" },
    { icon: Compass, label: "Explore", color: "from-indigo-400 to-indigo-600", href: "/explore" },
  ]

  const safetyHazards = [
    {
      name: "Jog Falls Trek Path",
      image: "/dangerous-trek-path-with-slippery-rocks.jpg",
      reason: "Slippery rocks during monsoon",
      severity: "high",
    },
    {
      name: "Coorg Night Safari",
      image: "/night-safari-with-wild-animals.jpg",
      reason: "Wild animal encounters reported",
      severity: "medium",
    },
    {
      name: "Hampi Cliff Areas",
      image: "/cliff-with-unstable-rocks.jpg",
      reason: "Unstable ground and loose rocks",
      severity: "high",
    },
  ]

  const recommendedSpots = [
    { name: "Mysore Palace", image: "/beautiful-mysore-palace-architecture.jpg", rating: "4.8" },
    { name: "Coorg Hills", image: "/green-hills-landscape-in-coorg.jpg", rating: "4.9" },
    { name: "Hampi Ruins", image: "/ancient-hampi-ruins-historical-site.jpg", rating: "4.7" },
    { name: "Gokarna Beach", image: "/scenic-gokarna-beach-sunset.jpg", rating: "4.6" },
  ]

  const featuredThisMonth = [
    { name: "Chikmagalur Coffee Estates", image: "/coffee-plantation-hills.jpg", rating: "4.8" },
    { name: "Jog Falls", image: "/waterfall-nature-scenic.jpg", rating: "4.9" },
    { name: "Bandipur National Park", image: "/wildlife-safari-forest.jpg", rating: "4.7" },
  ]

  const nearestToYou = [
    { name: "Lalbagh Botanical Garden", image: "/botanical-garden-flowers.jpg", rating: "4.5" },
    { name: "Bangalore Palace", image: "/palace-architecture-heritage.jpg", rating: "4.6" },
    { name: "Cubbon Park", image: "/urban-park-green-space.png", rating: "4.4" },
  ]

  const forYou = [
    { name: "Nandi Hills", image: "/hills-sunrise-viewpoint.jpg", rating: "4.7" },
    { name: "Shivanasamudra Falls", image: "/twin-waterfalls-river.jpg", rating: "4.8" },
    { name: "Lepakshi Temple", image: "/ancient-temple.png", rating: "4.6" },
  ]

  const SpotCard = ({ spot }: { spot: any }) => (
    <Card
      className="flex-shrink-0 w-40 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 bg-white border border-gray-200"
      onClick={() => router.push(`/hotel/${encodeURIComponent(spot.name)}`)}
    >
      <img src={spot.image || "/placeholder.svg"} alt={spot.name} className="w-full h-24 object-cover" />
      <div className="p-3 h-20">
        <h3 className="text-sm font-medium text-gray-800 mb-1">{spot.name}</h3>
        <div className="flex items-center gap-1 mb-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-gray-600">{spot.rating}</span>
        </div>
        <div className="text-xs text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-800">Open:</span>
            <span className="font-medium text-green-600">9 AM - 6 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-800">Entry:</span>
            <span className="font-medium text-blue-600">₹50</span>
          </div>
        </div>
      </div>
    </Card>
  )

  const SafetyHazardCard = ({ hazard }: { hazard: any }) => (
    <Card className="flex-shrink-0 w-40 rounded-2xl overflow-hidden shadow-md transition-all duration-300 bg-white border border-gray-200">
      <img src={hazard.image || "/placeholder.svg"} alt={hazard.name} className="w-full h-24 object-cover" />
      <div className="p-3 h-20">
        <div className="flex items-center gap-1 mb-1">
          <AlertCircle className={`h-3 w-3 ${hazard.severity === "high" ? "text-red-500" : "text-amber-500"}`} />
          <h3 className="text-sm font-medium text-gray-800">{hazard.name}</h3>
        </div>
        <p className="text-xs text-gray-600">{hazard.reason}</p>
      </div>
    </Card>
  )

  const handleCategoryClick = (category: any) => {
    if (category.href) {
      router.push(category.href)
    }
  }

  const handleMapClick = () => {
    router.push("/explore")
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center gap-3 p-4 pt-6">
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-gray-800 text-center">Tourist Spots</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-white bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl hover:from-pink-600 hover:to-pink-700 shadow-lg"
          onClick={() => router.push("/wishlist")}
        >
          <Heart className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search tourist spots"
            className="pl-10 bg-gray-50 border border-gray-200 rounded-full h-12 text-center text-gray-800 placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="flex-1 px-4 pb-20">
        <Card className="rounded-2xl overflow-hidden shadow-lg mb-6 h-48 relative cursor-pointer hover:shadow-xl transition-shadow bg-white border border-gray-200">
          <GoogleMap />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-800">Live Tourist Map</p>
                <p className="text-xs text-gray-600">Real-time attractions</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-4 gap-3 mb-8">
          {categories.map((category) => (
            <Card
              key={category.label}
              onClick={() => handleCategoryClick(category)}
              className={`relative p-4 h-28 flex flex-col items-center justify-center cursor-pointer text-white border-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br ${category.color}`}
            >
              <category.icon className="h-10 w-10 mb-2" />
              <span className="text-xs font-medium text-center leading-tight">{category.label}</span>
            </Card>
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-red-600 mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Places to Skip Due to Safety Hazards
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {safetyHazards.map((hazard, index) => (
              <SafetyHazardCard key={index} hazard={hazard} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recommended Spots</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {recommendedSpots.map((spot, index) => (
              <SpotCard key={index} spot={spot} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Featured This Month</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {featuredThisMonth.map((spot, index) => (
              <SpotCard key={index} spot={spot} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Nearest to You</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {nearestToYou.map((spot, index) => (
              <SpotCard key={index} spot={spot} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">For You</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {forYou.map((spot, index) => (
              <SpotCard key={index} spot={spot} />
            ))}
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
