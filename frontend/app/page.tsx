import Header from "@/components/header"
import DashboardMockup from "@/components/dashboard-mockup"
import TrustedBy from "@/components/trusted-by"
import TrackWhales from "@/components/track-whales"
import AINavigator from "@/components/ai-navigator"
import RealTimeData from "@/components/real-time-data"
import Testimonials from "@/components/testimonials"
import FinalCTA from "@/components/final-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="whale-gradient overflow-hidden relative">
        <Header />

        <div className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-white font-medium text-6xl sm:text-7xl lg:text-8xl xl:text-[100px] leading-tight tracking-tight mb-16">
              <span className="block text-balance">Unlock Whale Movements, Dominate Crypto</span>
            </h1>

            {/* AI Feature Button */}
            <div className="flex items-center justify-center gap-4 mb-16">
              <a
                href="/aikiko"
                className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors duration-200 shadow-lg animate-pulse-glow"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">AI</span>
                Try <span className="font-semibold italic">Aikiko</span>
              </a>
            </div>

            {/* Dashboard Mockup */}
            <div className="relative z-10 -mb-80">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      <TrustedBy />
      <TrackWhales />
      <AINavigator />
      <RealTimeData />
      <Testimonials />
      <FinalCTA />

      {/* Footer Section */}
      <section className="whale-gradient py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/80 text-sm">© 2024 WhaleTracker. All rights reserved.</p>
        </div>
      </section>
    </main>
  )
}
