"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactUs() {
  return (
    <section id="contact" className="bg-[#1a1a1a] py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-white font-medium text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight mb-6">
            <span className="block text-balance">Contact Us</span>
          </h2>
          <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
            Ready to dominate crypto trading? Get in touch with our team and start your journey to profitable whale
            tracking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-[#2a2a2a] rounded-3xl overflow-hidden h-96 lg:h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74844097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635959934788!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#2a2a2a] rounded-2xl p-6 hover:bg-[#333333] transition-colors duration-200">
                <MapPin className="w-8 h-8 text-orange-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Address</h3>
                <p className="text-white/70">
                  123 Crypto Street
                  <br />
                  New York, NY 10001
                </p>
              </div>

              <div className="bg-[#2a2a2a] rounded-2xl p-6 hover:bg-[#333333] transition-colors duration-200">
                <Phone className="w-8 h-8 text-orange-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Phone</h3>
                <p className="text-white/70">+1 (555) 123-4567</p>
              </div>

              <div className="bg-[#2a2a2a] rounded-2xl p-6 hover:bg-[#333333] transition-colors duration-200">
                <Mail className="w-8 h-8 text-orange-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Email</h3>
                <p className="text-white/70">hello@whaletracker.com</p>
              </div>

              <div className="bg-[#2a2a2a] rounded-2xl p-6 hover:bg-[#333333] transition-colors duration-200">
                <Clock className="w-8 h-8 text-orange-400 mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Hours</h3>
                <p className="text-white/70">24/7 Support</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="First Name"
                  className="bg-[#2a2a2a] text-white placeholder-white/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="bg-[#2a2a2a] text-white placeholder-white/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#2a2a2a] text-white placeholder-white/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200"
              />

              <textarea
                placeholder="Your Message"
                rows={6}
                className="w-full bg-[#2a2a2a] text-white placeholder-white/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-200 resize-none"
              />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-4 rounded-2xl hover:from-orange-600 hover:to-red-600 transition-all duration-200"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
