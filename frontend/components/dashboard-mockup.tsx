"use client"

import { motion } from "framer-motion"
import { Bell, Search, TrendingUp } from "lucide-react"

export default function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="relative w-full max-w-6xl mx-auto"
    >
      {/* Browser Frame */}
      <div className="bg-gray-800 rounded-t-2xl p-4">
        <div className="flex items-center space-x-2">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, duration: 0.3 }}
            className="w-3 h-3 bg-red-500 rounded-full"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.9, duration: 0.3 }}
            className="w-3 h-3 bg-yellow-500 rounded-full"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.0, duration: 0.3 }}
            className="w-3 h-3 bg-green-500 rounded-full"
          />
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="bg-gray-900 rounded-b-2xl p-8 text-white relative overflow-hidden">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-2xl font-medium">My Account</h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                className="bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors duration-200"
              />
            </div>
            <Bell className="w-5 h-5 text-gray-400 hover:text-white transition-colors duration-200" />
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">MJ</span>
            </div>
          </div>
        </motion.div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Red Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-8 h-6 bg-yellow-400 rounded"></div>
              <div className="w-6 h-4 bg-white/20 rounded-full"></div>
            </div>
            <div className="text-xl font-medium mb-2">4670 4670 1230 99</div>
            <div className="flex justify-between text-sm">
              <div>
                <div className="text-white/70">Cardholder Name</div>
                <div>Michele Jordaan</div>
              </div>
              <div>
                <div className="text-white/70">Expiry Date</div>
                <div>01/22</div>
              </div>
            </div>
          </motion.div>

          {/* Blue Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white cursor-pointer"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-8 h-6 bg-yellow-400 rounded"></div>
              <div className="text-lg font-bold">VISA</div>
            </div>
            <div className="text-xl font-medium mb-2">1230 4678 4678 99</div>
            <div className="flex justify-between text-sm">
              <div>
                <div className="text-white/70">Cardholder Name</div>
                <div>Michele Jordaan</div>
              </div>
              <div>
                <div className="text-white/70">Expiry Date</div>
                <div>01/22</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Left sidebar and main content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="col-span-3 space-y-2"
          >
            <div className="flex items-center space-x-3 p-3 bg-blue-600 rounded-lg">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-sm">Dashboard</span>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors duration-200">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-400">Sales Report</span>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors duration-200">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-400">Wallet</span>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors duration-200">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-400">Transfer</span>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors duration-200">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-400">Message</span>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-800 rounded-lg cursor-pointer mt-8 transition-colors duration-200">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span className="text-sm text-gray-400">Setting</span>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="col-span-9"
          >
            {/* Transactions */}
            <div className="mb-6">
              <h3 className="text-xl font-medium mb-4">Transactions</h3>
              <div className="text-gray-400 text-sm mb-4">Pending</div>

              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.4 }}
                  className="flex items-center justify-between hover:bg-gray-800/50 p-2 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-xs">BJ</span>
                    </div>
                    <span className="text-sm">Brandon Jackberg</span>
                  </div>
                  <span className="text-sm text-green-400">+$50,000</span>
                </motion.div>
              </div>
            </div>

            {/* Chart and Stats */}
            <div className="grid grid-cols-2 gap-6">
              {/* Chart */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="bg-gray-800/50 rounded-lg p-4 h-32 relative hover:bg-gray-800/70 transition-colors duration-200"
              >
                <div className="text-2xl font-bold mb-2">$882.5</div>
                <svg className="w-full h-16" viewBox="0 0 200 60">
                  <motion.path
                    d="M 0 40 Q 50 30 100 20 T 200 10"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.6"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.6, duration: 1.5 }}
                  />
                </svg>
              </motion.div>

              {/* Circular Progress */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="bg-gray-800/50 rounded-lg p-4 h-32 flex items-center justify-center hover:bg-gray-800/70 transition-colors duration-200"
              >
                <div className="relative w-20 h-20">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="30" stroke="#374151" strokeWidth="8" fill="none" />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="30"
                      stroke="#fb4b37"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray="188"
                      strokeDashoffset="50"
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 188 }}
                      animate={{ strokeDashoffset: 50 }}
                      transition={{ delay: 1.7, duration: 1.2 }}
                    />
                  </svg>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Notification Popup */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-lg p-4 shadow-lg max-w-xs z-10 cursor-pointer"
        >
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-gray-900 text-sm font-medium">{"Got it, thanks for the heads up! If you..."}</div>
              <div className="text-gray-500 text-xs mt-1">Fin • 5m ago</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
