"use client"

import { useState } from "react"
import { ChevronLeft } from "lucide-react"

export default function WorkflowPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [agentType, setAgentType] = useState<string | null>(null)
  const [sources, setSources] = useState<string[]>([])

  const toggleSource = (s: string) => {
    setSources((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  return (
    <main className="min-h-screen text-white" style={{background:"radial-gradient(1200px 600px at 20% -10%, rgba(251,75,55,0.15), transparent), radial-gradient(800px 400px at 100% 0%, rgba(255,87,34,0.15), transparent), #0a0a0a"}}>
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-2">
          <a href="/aikiko" className="p-2 rounded-md hover:bg-white/10"><ChevronLeft className="w-5 h-5" /></a>
          <h1 className="text-lg font-semibold italic">Create Workflow</h1>
        </div>

        {step === 1 && (
          <section className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-4">
            <h2 className="text-sm text-white/60">Select an agent type</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                {k:'whale-watcher', label:'Whale Watcher'},
                {k:'alpha-analyst', label:'Alpha Analyst'},
                {k:'news-scanner', label:'News Scanner'},
                {k:'social-scout', label:'Social Scout'},
                {k:'dex-sniper', label:'DEX Sniper'},
                {k:'gas-guardian', label:'Gas Guardian'},
              ].map((t) => (
                <button
                  key={t.k}
                  onClick={() => { setAgentType(t.k); setStep(2) }}
                  className={`px-3 py-3 rounded-xl border text-sm text-left hover:bg-white/10 ${agentType===t.k ? 'bg-white/10 border-white/40' : 'bg-white/5 border-white/10'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-4">
            <h2 className="text-sm text-white/60">Pick data sources</h2>
            <div className="flex flex-wrap gap-2">
              {['Web','X','Telegram','RSS','Custom'].map((s) => (
                <button
                  key={s}
                  onClick={() => toggleSource(s)}
                  className={`px-3 py-2 rounded-full text-xs border ${sources.includes(s) ? 'bg-white/10 border-white/40' : 'bg-white/5 border-white/10'} hover:bg-white/10`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold"
              >
                Continue
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-4">
            <h2 className="text-sm text-white/60">Context</h2>
            <p className="text-sm text-white/80">Market regime: Sideways<br/>BTC: $68,240 • ETH: $3,120<br/>Last alert: 4m ago</p>
            <div className="flex justify-between items-center">
              <a href="/aikiko" className="text-xs text-white/60 hover:text-white">Back</a>
              <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold">Create Agent</button>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}



