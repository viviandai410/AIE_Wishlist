"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Loader2 } from "lucide-react"

type Message = {
  id: number
  text: string
  sender: "user" | "santa"
  timestamp: Date
}

export function SantaChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Ho ho ho! Welcome! I'm St. Nicholas, and I'm here to hear about your year. Have you been naughty or nice?",
      sender: "santa",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "")
      if (!apiUrl) {
        throw new Error("API URL not configured")
      }
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage.text }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response from Santa")
      }

      const data = await response.json()

      const santaMessage: Message = {
        id: Date.now() + 1,
        text: data.reply,
        sender: "santa",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, santaMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const isConfigError = error instanceof Error && error.message === "API URL not configured"
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: isConfigError 
          ? "Ho ho ho! Santa's workshop isn't connected yet. Please configure the NEXT_PUBLIC_API_URL environment variable!"
          : "Ho ho ho! It seems my connection to the North Pole is having issues. Please make sure the backend server is running and try again!",
        sender: "santa",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <Card className="bg-white border-4 border-red-600 shadow-2xl overflow-hidden">
      <div className="bg-red-600 text-white p-4 text-center">
        <h2 className="text-2xl font-bold">🎅 Chat with Santa</h2>
      </div>

      {/* Messages Area */}
      <div className="h-96 overflow-y-auto p-4 space-y-4" style={{ backgroundColor: "#fef6e8" }}>
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[70%] rounded-lg p-3 ${
                message.sender === "user" ? "bg-blue-500 text-white" : "bg-red-700 text-white"
              }`}
            >
              <p className="text-sm md:text-base">{message.text}</p>
              <span className="text-xs opacity-75 mt-1 block" suppressHydrationWarning>
                {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-red-700 text-white rounded-lg p-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Santa is typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t-4 border-red-600 p-4 bg-white">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Type your message to Santa..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            className="flex-1 border-2 border-red-400"
          />
          <Button
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-red-600 hover:bg-red-700 text-white"
            size="icon"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </Card>
  )
}
