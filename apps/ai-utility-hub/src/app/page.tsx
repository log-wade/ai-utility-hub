import Link from 'next/link'

function MeterIcon({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="glass-card p-6 text-center">
      <div className="relative w-24 h-24 mx-auto mb-4">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${value * 2.51} 251`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold font-mono">{value}%</span>
        </div>
      </div>
      <p className="text-sm text-dark-300">{label}</p>
    </div>
  )
}

function BenefitCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="glass-card p-8 hover:bg-white/10 transition-all group">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-5 group-hover:from-primary-500/30 group-hover:to-accent-500/30 transition-all">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-dark-300 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Now in Public Beta
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Intelligence as a{' '}
              <span className="gradient-text">Utility</span>
            </h1>

            <p className="text-xl md:text-2xl text-dark-300 mb-4 font-light">
              Pay only for what you use.
            </p>

            <p className="text-lg text-dark-400 max-w-2xl mx-auto mb-10">
              Access scalable AI intelligence on a pay-per-use basis — from simple tasks to complex
              problem-solving. No subscriptions. No upfront costs. Just pure, metered intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold hover:from-primary-500 hover:to-primary-400 transition-all shadow-lg shadow-primary-500/25"
              >
                Start Using AI Today
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-4 glass-card font-semibold hover:bg-white/10 transition-all"
              >
                View Pricing
              </Link>
            </div>

            {/* Meter visualizations */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <MeterIcon label="Text AI" value={32} color="#3388ff" />
              <MeterIcon label="Analysis" value={67} color="#00e682" />
              <MeterIcon label="Vision" value={18} color="#59abff" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              AI that works like your <span className="gradient-text">electric bill</span>
            </h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Just like electricity, you simply plug in and pay for what you consume. No complex pricing tiers,
              no wasted subscriptions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Connect',
                description:
                  'Sign up and get your API key in seconds. Integrate with a single line of code or use our web interface.',
              },
              {
                step: '02',
                title: 'Consume',
                description:
                  'Use AI for any task — text generation, data analysis, image understanding, code generation. Your meter tracks usage in real-time.',
              },
              {
                step: '03',
                title: 'Pay',
                description:
                  'At the end of each billing cycle, pay only for the intelligence tokens you consumed. No minimums, no maximums.',
              },
            ].map((item) => (
              <div key={item.step} className="glass-card p-8 relative overflow-hidden">
                <span className="absolute top-4 right-6 text-6xl font-black text-white/5">
                  {item.step}
                </span>
                <div className="relative">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why choose <span className="gradient-text">metered intelligence</span>?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Radical Affordability"
              description="Start at fractions of a cent per query. No subscriptions bleeding your budget when you're not using the service."
            />
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              title="Infinite Scalability"
              description="Scale from a single query to millions seamlessly. Our infrastructure grows with your needs — no capacity planning required."
            />
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Universal Access"
              description="AI intelligence should not be gatekept. Our utility model ensures anyone can access AI, anywhere in the world."
            />
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="No Resource Scarcity"
              description="Abundant AI for all. Our distributed infrastructure ensures there's always capacity available when you need it."
            />
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
              title="Full Transparency"
              description="Real-time usage dashboards, per-token billing breakdowns, and no hidden fees. You always know exactly what you're paying for."
            />
            <BenefitCard
              icon={
                <svg className="w-6 h-6 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              }
              title="Developer Friendly"
              description="RESTful APIs, SDKs for every language, webhooks, and streaming support. Integrate AI intelligence in minutes, not months."
            />
          </div>
        </div>
      </section>

      {/* Live Meter Demo */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 glow-blue">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Watch your meter in <span className="gradient-text">real time</span>
                </h2>
                <p className="text-dark-300 mb-6">
                  Our dashboard gives you full visibility into your AI consumption. Track tokens,
                  monitor costs, and optimize usage — all in real time.
                </p>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold hover:from-primary-500 hover:to-primary-400 transition-all"
                >
                  Try the Demo Dashboard
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Text Generation', value: 72, tokens: '14,400' },
                  { label: 'Data Analysis', value: 45, tokens: '9,000' },
                  { label: 'Image Processing', value: 28, tokens: '5,600' },
                  { label: 'Code Assistance', value: 61, tokens: '12,200' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-dark-300">{item.label}</span>
                      <span className="font-mono text-accent-400">{item.tokens} tokens</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="meter-bar"
                        style={{ '--meter-width': `${item.value}%` } as React.CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to plug into the future of{' '}
            <span className="gradient-text">intelligence</span>?
          </h2>
          <p className="text-dark-300 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of developers, businesses, and innovators who are already using AI the
            way it was meant to be — as a utility, not a luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl font-semibold hover:from-primary-500 hover:to-accent-500 transition-all shadow-lg shadow-primary-500/25"
            >
              Create Free Account
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 glass-card font-semibold hover:bg-white/10 transition-all"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
