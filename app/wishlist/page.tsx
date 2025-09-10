"use client"

import { useState, useRef } from "react"
import {
  Heart,
  X,
  Share2,
  MapPin,
  Star,
  Home,
  CreditCard,
  FileText,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Eye,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function WishlistPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const spots = [
    {
      id: 1,
      name: "Mysore Palace",
      location: "Mysore, Karnataka",
      image: "/mysore-palace-beautiful-architecture.jpg",
      rating: "4.8",
      description: "A magnificent royal palace with stunning Indo-Saracenic architecture",
      openHours: "10:00 AM - 5:30 PM",
      price: "₹70 (Indians), ₹200 (Foreigners)",
    },
    {
      id: 2,
      name: "Coorg Coffee Estates",
      location: "Coorg, Karnataka",
      image: "/coorg-hills-green-landscape.jpg",
      rating: "4.9",
      description: "Lush green coffee plantations with breathtaking hill views",
      openHours: "6:00 AM - 6:00 PM",
      price: "₹150 per person",
    },
    {
      id: 3,
      name: "Hampi Heritage Site",
      location: "Hampi, Karnataka",
      image: "/hampi-ancient-ruins-historical.jpg",
      rating: "4.7",
      description: "Ancient ruins and temples from the Vijayanagara Empire",
      openHours: "6:00 AM - 6:00 PM",
      price: "₹40 (Indians), ₹600 (Foreigners)",
    },
    {
      id: 4,
      name: "Gokarna Beach",
      location: "Gokarna, Karnataka",
      image: "/gokarna-beach-sunset-scenic.jpg",
      rating: "4.6",
      description: "Pristine beaches with golden sand and crystal clear waters",
      openHours: "24 Hours",
      price: "Free Entry",
    },
    {
      id: 5,
      name: "Jog Falls",
      location: "Shimoga, Karnataka",
      image: "/waterfall-nature-scenic.jpg",
      rating: "4.8",
      description: "India's second-highest plunge waterfall in monsoon season",
      openHours: "6:00 AM - 6:00 PM",
      price: "₹25 per person",
    },
  ]

  const handleSwipe = (direction: "left" | "right") => {
    if (isAnimating) return

    setIsAnimating(true)

    // Animate card out
    if (cardRef.current) {
      cardRef.current.style.transform = `translateX(${direction === "right" ? "100%" : "-100%"}) rotate(${direction === "right" ? "15deg" : "-15deg"})`
      cardRef.current.style.opacity = "0"
    }

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % spots.length)
      setIsAnimating(false)

      // Reset card position
      if (cardRef.current) {
        cardRef.current.style.transform = "translateX(0) rotate(0)"
        cardRef.current.style.opacity = "1"
      }
    }, 300)
  }

  const currentSpot = spots[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 pt-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-gray-600">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-gray-800 text-center">Wishlist Discovery</h1>
        </div>
        <div className="w-10 h-10"></div>
      </div>

      {/* Progress Indicator */}
      <div className="px-4 mb-6">
        <div className="flex gap-2">
          {spots.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-colors ${
                index === currentIndex ? "bg-pink-500" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
        <p className="text-center text-sm text-gray-600 mt-2">
          {currentIndex + 1} of {spots.length}
        </p>
      </div>

      {/* Swipe Card */}
      <div className="px-4 mb-8">
        <div className="relative h-[500px] flex items-center justify-center">
          <Card
            ref={cardRef}
            className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl transition-all duration-300"
            style={{
              boxShadow: "0 0 30px rgba(236, 72, 153, 0.4)",
            }}
          >
            <div className="relative">
              <img
                src={currentSpot.image || "/placeholder.svg"}
                alt={currentSpot.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold">{currentSpot.rating}</span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-2">{currentSpot.name}</h2>
              <div className="flex items-center gap-1 mb-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">{currentSpot.location}</span>
              </div>

              <p className="text-gray-700 mb-4 text-sm leading-relaxed">{currentSpot.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600">{currentSpot.openHours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-green-600">💰 {currentSpot.price}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-8 mb-8">
        <div className="flex justify-center items-center gap-6">
          {/* Pass Button */}
          <Button
            onClick={() => handleSwipe("left")}
            disabled={isAnimating}
            className="w-16 h-16 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(107, 114, 128, 0.3)",
            }}
          >
            <X className="h-8 w-8" />
          </Button>

          {/* Visit Button */}
          <Button
            onClick={() => router.push(`/hotel/${encodeURIComponent(currentSpot.name)}`)}
            className="w-16 h-16 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)",
            }}
          >
            <Eye className="h-8 w-8" />
          </Button>

          {/* Save Button */}
          <Button
            onClick={() => handleSwipe("right")}
            disabled={isAnimating}
            className="w-16 h-16 rounded-full bg-pink-500 hover:bg-pink-600 text-white shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(236, 72, 153, 0.5)",
            }}
          >
            <Heart className="h-8 w-8" />
          </Button>

          {/* Share Button */}
          <Button
            className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)",
            }}
          >
            <Share2 className="h-8 w-8" />
          </Button>
        </div>

        {/* Button Labels */}
        <div className="flex justify-center items-center gap-6 mt-3">
          <span className="text-xs text-gray-500 w-16 text-center">Pass</span>
          <span className="text-xs text-gray-500 w-16 text-center">Visit</span>
          <span className="text-xs text-gray-500 w-16 text-center">Save</span>
          <span className="text-xs text-gray-500 w-16 text-center">Share</span>
        </div>
      </div>

      {/* Swipe Instructions */}
      <div className="text-center px-4 mb-20">
        <p className="text-sm text-gray-500">Swipe right to save • Swipe left to skip</p>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: "Home", href: "/" },
            { icon: MapPin, label: "Tourist Spots", href: "/tourist-spots" },
            { icon: CreditCard, label: "Pay", href: "/pay" },
            { icon: FileText, label: "Documents", href: "/documents" },
            { icon: AlertTriangle, label: "SOS", href: "/sos" },
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              onClick={() => item.href && router.push(item.href)}
              className="flex flex-col items-center gap-1 p-2 h-auto text-gray-500"
            >
              <item.icon className="h-5 w-5" />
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
