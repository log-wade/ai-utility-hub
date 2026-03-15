'use client'

import { useState } from 'react'
import Link from 'next/link'

const bundles = [
  {
    name: 'Starter',
    tokens: '10,000',
    price: '$5',
    perToken: '$0.0005',
    description: 'Perfect for individuals and small projects',
    features: [
      'All AI services included',
      'Real-time usage dashboard',
      'Community support',
      'API access',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    tokens: '100,000',
    price: '$40',
    perToken: '$0.0004',
    description: 'For growing teams and applications',
    features: [
      'Everything in Starter',
      '20% volume discount',
      'Priority support',
      'Webhook integrations',
      'Team management',
    ],
    popular: true,
  },
  {
    name: 'Scale',
    tokens: '1,000,000',
    price: '$300',
    perToken: '$0.0003',
    description: 'For high-volume production workloads',
    features: [
      'Everything in Growth',
      '40% volume discount',
      'Dedicated support',
      'SLA guarantee (99.9%)',
      'Custom model access',
      'SSO & audit logs',
    ],
    popular: false,
  },
  {
    name: 'Enterprise',
    tokens: 'Unlimited',
    price: 'Custom',
    perToken: 'Volume-based',
    description: 'For organizations with massive AI needs',
    features: [
      'Everything in Scale',
      'Highest volume discounts',
      'On-premise deployment option',
      'Dedicated account manager',
      'Custom SLA (up to 99.99%)',
      'Model fine-tuning included',
    ],
    popular: false,
  },
]

const usageExamples = [
  { task: 'Simple chatbot response', tokens: 2, cost: '$0.001' },
  { task: 'Email draft generation', tokens: 8, cost: '$0.004' },
  { task: 'Document summarization (5 pages)', tokens: 15, cost: '$0.008' },
  { task: 'Sentiment analysis (100 reviews)', tokens: 50, cost: '$0.025' },
  { task: 'Code review (500 lines)', tokens: 30, cost: '$0.015' },
  { task: 'Image classification', tokens: 10, cost: '$0.005' },
  { task: 'Full dataset analysis (10k rows)', tokens: 200, cost: '$0.10' },
  { task: 'Custom model inference', tokens: 100, cost: '$0.05' },
]

export default function PricingPage() {
  const [sliderValue, setSliderValue] = useState(50000)

  const calculateCost = (tokens: number) => {
    if (tokens <= 10000) return tokens * 0.0005
    if (tokens <= 100000) return tokens * 0.0004
    return tokens * 0.0003
  }

  const estimatedCost = calculateCost(sliderValue)

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Transparent, <span className="gradient-text">metered pricing</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            No hidden fees. No surprises. Pay only for the intelligence tokens you consume.
            Volume discounts make it &ldquo;too cheap to meter&rdquo; at scale.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16 bg-dark-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 glow-blue">
            <h2 className="text-2xl font-bold mb-2 text-center">Usage Calculator</h2>
            <p className="text-dark-400 text-center mb-8">Estimate your monthly cost</p>

            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <span className="text-dark-300">Monthly tokens</span>
                <span className="font-mono text-xl font-bold gradient-text">
                  {sliderValue.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="1000"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-primary-500 [&::-webkit-slider-thumb]:to-accent-500"
              />
              <div className="flex justify-between text-xs text-dark-500 mt-1">
                <span>1K</span>
                <span>250K</span>
                <span>500K</span>
                <span>750K</span>
                <span>1M</span>
              </div>
            </div>

            <div className="text-center p-6 bg-white/5 rounded-xl">
              <p className="text-dark-400 text-sm mb-1">Estimated monthly cost</p>
              <p className="text-4xl font-bold gradient-text">${estimatedCost.toFixed(2)}</p>
              <p className="text-dark-500 text-xs mt-2">
                ${(estimatedCost / sliderValue * 1000).toFixed(4)} per 1K tokens
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bundles */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Token <span className="gradient-text">Bundles</span>
            </h2>
            <p className="text-dark-300">
              Pre-purchase tokens for volume discounts, or pay as you go.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className={`glass-card p-8 flex flex-col relative ${
                  bundle.popular ? 'border-primary-500/50 glow-blue' : ''
                }`}
              >
                {bundle.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1">{bundle.name}</h3>
                <p className="text-dark-400 text-sm mb-4">{bundle.description}</p>
                <div className="mb-1">
                  <span className="text-3xl font-bold">{bundle.price}</span>
                  {bundle.price !== 'Custom' && (
                    <span className="text-dark-400 text-sm"> / bundle</span>
                  )}
                </div>
                <p className="text-sm text-accent-400 font-mono mb-6">
                  {bundle.tokens} tokens @ {bundle.perToken}/token
                </p>
                <ul className="space-y-2 mb-8 flex-grow">
                  {bundle.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-dark-300">
                      <svg className="w-4 h-4 text-accent-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center px-6 py-3 rounded-xl font-semibold transition-all ${
                    bundle.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {bundle.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Examples */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Real-world <span className="gradient-text">token costs</span>
            </h2>
            <p className="text-dark-300">
              See exactly what common tasks cost. No surprises.
            </p>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-dark-300">Task</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-dark-300">Tokens</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-dark-300">Est. Cost</th>
                </tr>
              </thead>
              <tbody>
                {usageExamples.map((example) => (
                  <tr key={example.task} className="border-b border-white/5 hover:bg-white/5">
                    <td className="px-6 py-4 text-sm">{example.task}</td>
                    <td className="px-6 py-4 text-sm text-right font-mono text-primary-300">
                      {example.tokens}
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-mono text-accent-400">
                      {example.cost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-dark-500 text-xs mt-4">
            * Costs shown at Starter tier pricing ($0.0005/token). Volume discounts apply at higher tiers.
          </p>
        </div>
      </section>

      {/* Too Cheap to Meter */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Approaching <span className="gradient-text">&ldquo;too cheap to meter&rdquo;</span>
          </h2>
          <p className="text-dark-300 text-lg mb-4 max-w-2xl mx-auto">
            For high-volume users, our Scale and Enterprise tiers bring per-token costs so low
            that AI intelligence becomes practically free. At 1M+ tokens, each individual AI task
            costs less than a fraction of a penny.
          </p>
          <p className="text-dark-400 mb-10 max-w-2xl mx-auto">
            As our infrastructure scales and AI costs continue to drop, we pass savings directly
            to you. Our goal: make metered intelligence as affordable as tap water.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl font-semibold hover:from-primary-500 hover:to-accent-500 transition-all shadow-lg"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  )
}
