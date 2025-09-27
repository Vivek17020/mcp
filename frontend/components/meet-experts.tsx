"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const experts = [
  {
    name: "Sarah Chen",
    role: "Crypto Analyst",
    image: "/professional-woman-crypto-analyst.jpg",
    description:
      "Former Goldman Sachs analyst with 8+ years in crypto markets. Specializes in whale movement patterns and institutional trading strategies.",
  },
  {
    name: "Marcus Rodriguez",
    role: "Blockchain Developer",
    image: "/professional-man-blockchain-developer.jpg",
    description:
      "Lead developer with expertise in DeFi protocols and smart contract analysis. Built tracking systems for major crypto exchanges.",
  },
  {
    name: "Dr. Emily Watson",
    role: "Data Scientist",
    image: "/professional-woman-data-scientist.png",
    description:
      "PhD in Machine Learning from MIT. Develops AI algorithms for predicting crypto market movements and whale behavior analysis.",
  },
]

export default function MeetExperts() {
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
            <span className="block text-balance">Meet Experts</span>
          </h2>
          <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
            Our team of seasoned professionals brings decades of combined experience in crypto analysis, blockchain
            development, and market intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map((expert, index) => (
            <motion.div
              key={expert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-[#2a2a2a] rounded-3xl p-8 hover:bg-[#333333] transition-all duration-300">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <Image
                    src={expert.image || "/placeholder.svg"}
                    alt={expert.name}
                    width={400}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-white font-semibold text-2xl mb-2">{expert.name}</h3>
                <p className="text-orange-400 font-medium text-lg mb-4">{expert.role}</p>
                <p className="text-white/70 leading-relaxed">{expert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
