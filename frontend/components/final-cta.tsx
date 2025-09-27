"use client"

import { motion } from "framer-motion"

export default function FinalCTA() {
  return (
    <section className="bg-[#1a1a1a] py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-white font-medium text-5xl sm:text-6xl lg:text-8xl xl:text-[120px] leading-tight tracking-tight mb-12">
            <span className="block text-balance">Let's Do Something Great Together!</span>
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold text-xl px-12 py-6 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-2xl"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
