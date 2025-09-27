"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Alex Thompson",
    role: "Crypto Trader",
    avatar: "/crypto-trader-avatar.png",
    rating: 5,
    text: "WhaleTracker has completely transformed my trading strategy. The whale movement alerts have helped me make profitable trades I would have missed otherwise.",
  },
  {
    name: "Maria Santos",
    role: "Investment Manager",
    avatar: "/investment-manager-avatar.jpg",
    rating: 5,
    text: "The real-time analytics and AI predictions are incredibly accurate. Our portfolio performance has improved by 40% since using WhaleTracker.",
  },
  {
    name: "David Kim",
    role: "DeFi Enthusiast",
    avatar: "/defi-enthusiast-avatar.jpg",
    rating: 5,
    text: "Finally, a platform that gives retail traders the same insights as institutions. The whale tracking features are unmatched in the market.",
  },
  {
    name: "Jennifer Liu",
    role: "Hedge Fund Analyst",
    avatar: "/hedge-fund-analyst-avatar.jpg",
    rating: 5,
    text: "We've integrated WhaleTracker into our institutional workflow. The data quality and speed of alerts have exceeded our expectations.",
  },
  {
    name: "Robert Johnson",
    role: "Crypto Influencer",
    avatar: "/crypto-influencer-avatar.png",
    rating: 5,
    text: "I recommend WhaleTracker to all my followers. It's the most comprehensive whale tracking platform available today.",
  },
  {
    name: "Lisa Chen",
    role: "Portfolio Manager",
    avatar: "/portfolio-manager-avatar.jpg",
    rating: 5,
    text: "The AI Navigator feature is a game-changer. It's like having a crypto expert analyzing the market 24/7 for optimal entry and exit points.",
  },
]

export default function Testimonials() {
  return (
    <section className="bg-[#1a1a1a] py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-white font-medium text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight mb-6">
            <span className="block text-balance">Testimonials</span>
          </h2>
          <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
            Hear from our community of successful traders and investors who have transformed their crypto strategies
            with Aikiko.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-[#2a2a2a] rounded-3xl p-8 hover:bg-[#333333] transition-all duration-300 h-full">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="text-white font-semibold text-lg">{testimonial.name}</h4>
                    <p className="text-orange-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-white/80 leading-relaxed">{testimonial.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
