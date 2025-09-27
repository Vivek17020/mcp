"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-50 w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex-shrink-0"
          >
            <h1 className="text-white text-2xl font-semibold italic tracking-tight">Aikiko</h1>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="hidden md:flex items-center space-x-8"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              className="text-white hover:text-white/80 transition-colors duration-200 px-4 py-2"
            >
              Home
            </motion.a>
            <motion.a
              href="#features"
              whileHover={{ scale: 1.05 }}
              className="text-white hover:text-white/80 transition-colors duration-200 px-4 py-2"
            >
              Features
            </motion.a>
            <motion.a
              href="#team"
              whileHover={{ scale: 1.05 }}
              className="text-white hover:text-white/80 transition-colors duration-200 px-4 py-2"
            >
              Team
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="text-white hover:text-white/80 transition-colors duration-200 px-4 py-2"
            >
              Contact
            </motion.a>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden md:flex items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200 font-medium"
            >
              Signup
            </motion.button>
          </motion.div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-white/80 transition-colors duration-200 p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/20 backdrop-blur-sm rounded-lg mt-2">
              <a href="#" className="text-white hover:text-white/80 block px-3 py-2 transition-colors duration-200">
                Home
              </a>
              <a
                href="#features"
                className="text-white hover:text-white/80 block px-3 py-2 transition-colors duration-200"
              >
                Features
              </a>
              <a href="#team" className="text-white hover:text-white/80 block px-3 py-2 transition-colors duration-200">
                Team
              </a>
              <a
                href="#contact"
                className="text-white hover:text-white/80 block px-3 py-2 transition-colors duration-200"
              >
                Contact
              </a>
              <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200 font-medium mx-3 mt-2">
                Signup
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
