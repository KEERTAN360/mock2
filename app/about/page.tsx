"use client"
import { ArrowLeft, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function AboutPage() {
  const router = useRouter()
  const [age, setAge] = useState("")
  const [travelType, setTravelType] = useState("")
  const [drinks, setDrinks] = useState(false)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [router])

  const handleSave = () => {
    // Save preferences to localStorage
    localStorage.setItem("userAge", age)
    localStorage.setItem("userTravelType", travelType)
    localStorage.setItem("userDrinks", drinks.toString())

    // Navigate back to home
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-white flex flex-col force-dark-text">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="text-gray-700 hover:bg-gray-100 rounded-xl"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold text-gray-800">About Yourself</h1>
        <div className="w-10" />
      </div>

      {/* Content */}
      <div className="flex-1 p-6 pb-24">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <User className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Tell us about yourself</h2>
            <p className="">Help us personalize your Karnataka experience</p>
          </div>

          <div className="space-y-8">
            {/* Age Group */}
            <div>
              <label className="text-lg font-semibold text-gray-800 mb-4 block">Age Group</label>
              <div className="grid grid-cols-3 gap-3">
                {["18-25", "26-35", "36-45", "46-60", "60+"].map((ageGroup) => (
                  <Button
                    key={ageGroup}
                    variant={age === ageGroup ? "default" : "outline"}
                    onClick={() => setAge(ageGroup)}
                    className={`h-12 rounded-xl transition-all duration-300 ${
                      age === ageGroup
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {ageGroup}
                  </Button>
                ))}
              </div>
            </div>

            {/* Travel Type */}
            <div>
              <label className="text-lg font-semibold text-gray-800 mb-4 block">Travel Type</label>
              <div className="grid grid-cols-2 gap-3">
                {["Solo", "Couple", "Family", "Friends"].map((type) => (
                  <Button
                    key={type}
                    variant={travelType === type ? "default" : "outline"}
                    onClick={() => setTravelType(type)}
                    className={`h-12 rounded-xl transition-all duration-300 ${
                      travelType === type
                        ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg transform scale-105"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>

            {/* Drinks */}
            <div>
              <label className="text-lg font-semibold text-gray-800 mb-4 block">Do you drink?</label>
              <div className="flex items-center justify-center gap-6 p-6 bg-gray-50 border border-gray-200 rounded-2xl">
                <span
                  className={`text-lg transition-colors duration-300 ${!drinks ? "text-gray-800 font-semibold" : "text-gray-400"}`}
                >
                  No
                </span>
                <div
                  className="relative w-20 h-10 bg-gray-200 rounded-full cursor-pointer transition-all duration-300 hover:shadow-md"
                  onClick={() => setDrinks(!drinks)}
                >
                  <div
                    className={`absolute top-1 left-1 w-8 h-8 rounded-full transition-all duration-500 ease-out transform ${
                      drinks ? "translate-x-10 bg-green-500 shadow-lg" : "translate-x-0 bg-white shadow-md"
                    }`}
                  />
                </div>
                <span
                  className={`text-lg transition-colors duration-300 ${drinks ? "text-gray-800 font-semibold" : "text-gray-400"}`}
                >
                  Yes
                </span>
              </div>
            </div>

            {/* Save Button */}
            <Button
              onClick={handleSave}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl text-white hover:from-green-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Save Preferences
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
