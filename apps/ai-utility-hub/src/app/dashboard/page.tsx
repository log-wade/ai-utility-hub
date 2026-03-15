'use client'

import { useState, useEffect } from 'react'

function useAnimatedCounter(target: number, duration: number = 2000) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.floor(target * progress))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return value
}

function MeterGauge({ label, value, max, unit, color }: {
  label: string
  value: number
  max: number
  unit: string
  color: string
}) {
  const percentage = (value / max) * 100

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-dark-300">{label}</span>
        <span className="text-sm font-mono" style={{ color }}>
          {value.toLocaleString()} {unit}
        </span>
      </div>
      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-dark-500">0</span>
        <span className="text-xs text-dark-500">{max.toLocaleString()} {unit}</span>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const totalTokens = useAnimatedCounter(41200)
  const totalCost = useAnimatedCounter(1648, 2000) // in cents
  const [liveTokens, setLiveTokens] = useState(41200)

  // Simulate real-time token consumption
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTokens((prev) => prev + Math.floor(Math.random() * 15) + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const recentActivity = [
    { time: '2 min ago', service: 'Text Generation', tokens: 12, status: 'completed' },
    { time: '5 min ago', service: 'Data Analysis', tokens: 85, status: 'completed' },
    { time: '8 min ago', service: 'Image Classification', tokens: 10, status: 'completed' },
    { time: '12 min ago', service: 'Code Review', tokens: 34, status: 'completed' },
    { time: '15 min ago', service: 'Summarization', tokens: 8, status: 'completed' },
    { time: '22 min ago', service: 'Sentiment Analysis', tokens: 45, status: 'completed' },
    { time: '30 min ago', service: 'Text Generation', tokens: 15, status: 'completed' },
    { time: '45 min ago', service: 'Custom Inference', tokens: 120, status: 'completed' },
  ]

  const dailyUsage = [
    { day: 'Mon', tokens: 5200 },
    { day: 'Tue', tokens: 7800 },
    { day: 'Wed', tokens: 6100 },
    { day: 'Thu', tokens: 8900 },
    { day: 'Fri', tokens: 7400 },
    { day: 'Sat', tokens: 3200 },
    { day: 'Sun', tokens: 2600 },
  ]

  const maxDaily = Math.max(...dailyUsage.map((d) => d.tokens))

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-8 bg-dark-900/50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">Usage Dashboard</h1>
              <p className="text-sm text-dark-400">Demo — Real-time token consumption</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
              <span className="text-sm text-accent-400 font-mono">Live</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-6">
              <p className="text-xs text-dark-400 mb-1 uppercase tracking-wider">Tokens Used</p>
              <p className="text-2xl font-bold font-mono gradient-text">
                {liveTokens.toLocaleString()}
              </p>
              <p className="text-xs text-dark-500 mt-1">of 100,000 budget</p>
            </div>
            <div className="glass-card p-6">
              <p className="text-xs text-dark-400 mb-1 uppercase tracking-wider">Current Cost</p>
              <p className="text-2xl font-bold font-mono text-accent-400">
                ${(liveTokens * 0.0004).toFixed(2)}
              </p>
              <p className="text-xs text-dark-500 mt-1">Growth tier pricing</p>
            </div>
            <div className="glass-card p-6">
              <p className="text-xs text-dark-400 mb-1 uppercase tracking-wider">API Calls</p>
              <p className="text-2xl font-bold font-mono">1,247</p>
              <p className="text-xs text-dark-500 mt-1">this billing period</p>
            </div>
            <div className="glass-card p-6">
              <p className="text-xs text-dark-400 mb-1 uppercase tracking-wider">Avg Latency</p>
              <p className="text-2xl font-bold font-mono">142ms</p>
              <p className="text-xs text-dark-500 mt-1">p95 response time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Charts & Meters */}
      <section className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Service Breakdown */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-2">Usage by Service</h3>
              <MeterGauge label="Text Generation" value={14400} max={30000} unit="tokens" color="#3388ff" />
              <MeterGauge label="Data Analysis" value={9800} max={30000} unit="tokens" color="#00e682" />
              <MeterGauge label="Code Assistance" value={8200} max={30000} unit="tokens" color="#59abff" />
              <MeterGauge label="Image Processing" value={5600} max={30000} unit="tokens" color="#2bfda2" />
              <MeterGauge label="Custom Inference" value={3200} max={30000} unit="tokens" color="#8ecaff" />
            </div>

            {/* Weekly Bar Chart */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-6">Weekly Consumption</h3>
              <div className="flex items-end gap-3 h-48">
                {dailyUsage.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-mono text-dark-400">
                      {(day.tokens / 1000).toFixed(1)}k
                    </span>
                    <div className="w-full relative" style={{ height: `${(day.tokens / maxDaily) * 100}%` }}>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-600 to-accent-500 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-xs text-dark-500">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-dark-400 uppercase tracking-wider">Time</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-dark-400 uppercase tracking-wider">Service</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-dark-400 uppercase tracking-wider">Tokens</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-dark-400 uppercase tracking-wider">Cost</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-dark-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((activity, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                    <td className="px-6 py-3 text-sm text-dark-400">{activity.time}</td>
                    <td className="px-6 py-3 text-sm">{activity.service}</td>
                    <td className="px-6 py-3 text-sm text-right font-mono text-primary-300">
                      {activity.tokens}
                    </td>
                    <td className="px-6 py-3 text-sm text-right font-mono text-dark-300">
                      ${(activity.tokens * 0.0004).toFixed(4)}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent-500/10 text-accent-400 text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                        {activity.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Budget Alert */}
      <section className="py-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-6 border-l-4 border-primary-500">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Budget Status: Healthy</h4>
                <p className="text-sm text-dark-300">
                  You&apos;ve used {((liveTokens / 100000) * 100).toFixed(1)}% of your monthly token budget.
                  At current consumption rate, you&apos;ll use approximately 62,000 tokens this billing period,
                  well within your 100,000 token budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
