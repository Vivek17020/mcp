"use client"

import { useState } from "react"

export default function AINavigator() {
  const [usdcEnabled, setUsdcEnabled] = useState(true)
  const [usDollarsEnabled, setUsDollarsEnabled] = useState(true)

  return (
    <section className="bg-[#1a1a1a] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-white text-5xl font-medium mb-6 leading-tight">AI Navigator</h2>
            <p className="text-gray-400 text-lg mb-8">
              Navigate the crypto market with our AI-powered Navigator, providing real-time insights and automated
              intelligence on whale movements and market trends.
            </p>
          </div>

          {/* Right side - Toggle Controls */}
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">$</span>
                </div>
                <span className="text-white font-medium">USDC</span>
              </div>
              <button
                onClick={() => setUsdcEnabled(!usdcEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  usdcEnabled ? "bg-green-500" : "bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    usdcEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">$</span>
                </div>
                <span className="text-white font-medium">Us Dollars</span>
              </div>
              <button
                onClick={() => setUsDollarsEnabled(!usDollarsEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  usDollarsEnabled ? "bg-green-500" : "bg-gray-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    usDollarsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
