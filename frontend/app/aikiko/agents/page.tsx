"use client"

import { Plus } from "lucide-react"

export default function AgentsPage() {
  const agents = [
    { id: "a1", name: "Whale Watcher", desc: "Tracks large wallet movements", color: "from-orange-500 to-red-500" },
    { id: "a2", name: "Alpha Analyst", desc: "Summarizes market regimes", color: "from-yellow-500 to-orange-500" },
  ]

  return (
    <main className="min-h-screen text-white" style={{background:"radial-gradient(1200px 600px at 20% -10%, rgba(251,75,55,0.15), transparent), radial-gradient(800px 400px at 100% 0%, rgba(255,87,34,0.15), transparent), #0a0a0a"}}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold italic">Your Agents</h1>
          <a href="/aikiko/workflow" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-sm font-semibold">
            <Plus className="w-4 h-4" /> Create Agent
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((a) => (
            <div key={a.id} className="rounded-2xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors">
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${a.color} mb-3`} />
              <h3 className="font-semibold mb-1">{a.name}</h3>
              <p className="text-sm text-white/70">{a.desc}</p>
            </div>
          ))}
          <a href="/aikiko/workflow" className="rounded-2xl border border-dashed border-white/20 p-4 text-left hover:bg-white/5">
            <div className="h-10 w-10 rounded-lg bg-white/10 mb-3 grid place-items-center">
              <Plus className="w-5 h-5" />
            </div>
            <div className="font-semibold">New Agent</div>
            <div className="text-sm text-white/70">Design an agent with workflows.</div>
          </a>
        </div>
      </div>
    </main>
  )
}


