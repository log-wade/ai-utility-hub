'use client'

import { useState } from 'react'

type FormType = 'inquiry' | 'register' | 'api'

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<FormType>('inquiry')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const tabs: { id: FormType; label: string }[] = [
    { id: 'inquiry', label: 'General Inquiry' },
    { id: 'register', label: 'Create Account' },
    { id: 'api', label: 'API Access' },
  ]

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Get <span className="gradient-text">connected</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Ready to start using metered intelligence? Sign up, request API access, or just say hello.
          </p>
        </div>
      </section>

      {/* Forms */}
      <section className="py-16 bg-dark-900/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 p-1 bg-white/5 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSubmitted(false) }}
                className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white'
                    : 'text-dark-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="glass-card p-12 text-center glow-green">
              <div className="w-16 h-16 rounded-full bg-accent-500/20 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Submitted Successfully!</h3>
              <p className="text-dark-300">We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8">
              {/* Common fields */}
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-dark-300 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              {/* Registration fields */}
              {activeTab === 'register' && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Password *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                      placeholder="Min 8 characters"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Company (optional)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </>
              )}

              {/* API Access fields */}
              {activeTab === 'api' && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Expected Monthly Token Usage *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                    >
                      <option value="">Select range</option>
                      <option value="10k">Under 10,000 tokens</option>
                      <option value="100k">10,000 — 100,000 tokens</option>
                      <option value="1m">100,000 — 1,000,000 tokens</option>
                      <option value="10m">1,000,000+ tokens</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-dark-300 mb-2">
                      Primary Use Case *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
                    >
                      <option value="">Select use case</option>
                      <option value="chatbot">Conversational AI / Chatbots</option>
                      <option value="analysis">Data Analysis</option>
                      <option value="content">Content Generation</option>
                      <option value="code">Code Generation / Review</option>
                      <option value="vision">Image / Vision AI</option>
                      <option value="custom">Custom / Other</option>
                    </select>
                  </div>
                </>
              )}

              {/* Message for inquiry */}
              {activeTab === 'inquiry' && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none"
                    placeholder="How can we help?"
                  />
                </div>
              )}

              {/* Privacy consent */}
              <div className="mb-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 rounded border-white/20 bg-white/5"
                  />
                  <span className="text-xs text-dark-400">
                    I agree to the processing of my personal data in accordance with the{' '}
                    <span className="text-primary-400 underline">Privacy Policy</span>. We comply
                    with GDPR and CCPA regulations.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold hover:from-primary-500 hover:to-primary-400 transition-all"
              >
                {activeTab === 'inquiry' && 'Send Message'}
                {activeTab === 'register' && 'Create Free Account'}
                {activeTab === 'api' && 'Request API Access'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                label: 'Email',
                value: 'hello@aiutilityhub.com',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                label: 'Developer Support',
                value: 'dev@aiutilityhub.com',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                ),
              },
              {
                label: 'Enterprise Sales',
                value: 'sales@aiutilityhub.com',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
              },
            ].map((contact) => (
              <div key={contact.label} className="glass-card p-8 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mx-auto mb-4 text-primary-400">
                  {contact.icon}
                </div>
                <h3 className="font-semibold mb-1">{contact.label}</h3>
                <p className="text-sm text-primary-300">{contact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
