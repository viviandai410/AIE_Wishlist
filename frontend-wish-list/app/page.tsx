"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Snowflakes } from "@/components/snowflakes"
import { ScrollParchment } from "@/components/scroll-parchment"
import { SantaChat } from "@/components/santa-chat"
import { Sparkles, TreePine, Snowflake, Waves, Cookie, Lock, Plus } from "lucide-react"

type Wish = {
  id: number
  text: string
  verdict: "NICE" | "NAUGHTY"
}

type Theme = {
  id: string
  name: string
  icon: React.ReactNode
  unlockAt: number
  unlocked: boolean
}

export default function SantaWishList() {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [currentWish, setCurrentWish] = useState("")
  const [christmasSpirit, setChristmasSpirit] = useState(0)
  const [themes, setThemes] = useState<Theme[]>([
    { id: "classic", name: "Classic", icon: <TreePine className="w-5 h-5" />, unlockAt: 0, unlocked: true },
    { id: "snow", name: "Snow", icon: <Snowflake className="w-5 h-5" />, unlockAt: 20, unlocked: false },
    { id: "aurora", name: "Aurora", icon: <Waves className="w-5 h-5" />, unlockAt: 60, unlocked: false },
    { id: "gingerbread", name: "Gingerbread", icon: <Cookie className="w-5 h-5" />, unlockAt: 100, unlocked: false },
  ])
  const [selectedTheme, setSelectedTheme] = useState("classic")

  useEffect(() => {
    const spiritLevel = Math.min((wishes.length / 5) * 100, 100)
    setChristmasSpirit(spiritLevel)

    setThemes((prevThemes) =>
      prevThemes.map((theme) => ({
        ...theme,
        unlocked: spiritLevel >= theme.unlockAt,
      })),
    )
  }, [wishes])

  const addWish = () => {
    if (currentWish.trim()) {
      const verdict = Math.random() > 0.3 ? "NICE" : "NAUGHTY"
      const newWish: Wish = {
        id: Date.now(),
        text: currentWish,
        verdict,
      }
      setWishes([...wishes, newWish])
      setCurrentWish("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addWish()
    }
  }

  const completeList = () => {
    alert(`🎅 Ho ho ho! Your wish list is complete with ${wishes.length} wishes!`)
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "#3d2817" }}>
      <Snowflakes />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Santa Image */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-500 shadow-2xl">
              <img src="/images/cool-santa.png" alt="Cool Santa" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-yellow-500 rounded-full p-2">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Main Scroll */}
        <ScrollParchment>
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-serif text-green-700 mb-2 font-bold">Santa's Magical Wish List</h1>
            <p className="text-lg italic" style={{ color: "#6b4423" }}>
              Write your wishes upon the enchanted scroll
            </p>
          </div>

          {/* Christmas Spirit Meter */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold" style={{ color: "#6b4423" }}>
                Christmas Spirit Meter
              </h2>
              <span className="text-lg font-bold text-green-700">{christmasSpirit.toFixed(0)}%</span>
            </div>
            <div className="relative">
              <Progress value={christmasSpirit} className="h-6 bg-amber-200" />
              <div className="absolute inset-0 flex items-center px-2 overflow-hidden">
                {christmasSpirit > 0 && (
                  <div className="flex gap-1" style={{ width: `${christmasSpirit}%` }}>
                    {Array.from({ length: Math.floor(christmasSpirit / 10) }).map((_, i) => (
                      <Sparkles key={i} className="w-4 h-4 text-yellow-500" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Theme Unlocking System */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "#6b4423" }}>
              Magical Themes
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => theme.unlocked && setSelectedTheme(theme.id)}
                  disabled={!theme.unlocked}
                  className={`relative p-4 rounded-lg border-2 transition-all ${
                    theme.unlocked
                      ? selectedTheme === theme.id
                        ? "border-green-600 bg-green-50"
                        : "border-amber-400 bg-white hover:bg-amber-50"
                      : "border-gray-300 bg-gray-100 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    {theme.unlocked ? (
                      <div className="text-green-700">{theme.icon}</div>
                    ) : (
                      <Lock className="w-5 h-5 text-gray-400" />
                    )}
                    <span className={`text-sm font-medium ${theme.unlocked ? "text-gray-800" : "text-gray-400"}`}>
                      {theme.name}
                    </span>
                    {!theme.unlocked && <span className="text-xs text-gray-500">{theme.unlockAt}%</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Wish Input */}
          <div className="mb-8">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your Christmas wish here..."
                value={currentWish}
                onChange={(e) => setCurrentWish(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 border-2 border-amber-400 bg-white"
              />
              <Button onClick={addWish} className="bg-green-700 hover:bg-green-800 text-white" size="icon">
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Wish List */}
          {wishes.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4" style={{ color: "#6b4423" }}>
                Your Wishes
              </h2>
              <div className="space-y-3">
                {wishes.map((wish, index) => (
                  <div key={wish.id} className="p-4 bg-white rounded-lg border-2 border-amber-300 shadow-sm">
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2">{wish.text}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium" style={{ color: "#6b4423" }}>
                            Santa's verdict:
                          </span>
                          {wish.verdict === "NICE" ? (
                            <Badge className="bg-green-600 hover:bg-green-700 text-white">✨ NICE</Badge>
                          ) : (
                            <Badge className="bg-red-600 hover:bg-red-700 text-white">🔥 NAUGHTY</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Complete Button */}
          {wishes.length > 0 && (
            <div className="text-center">
              <Button onClick={completeList} className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6">
                🎄 Complete My List
              </Button>
            </div>
          )}
        </ScrollParchment>

        {/* Santa Chat Window */}
        <div className="mt-8">
          <SantaChat />
        </div>
      </div>
    </div>
  )
}
