import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services — AI Utility Hub',
  description:
    'Explore our AI services: chatbots, data analysis, image processing, code generation, and enterprise integrations. All metered by intelligence tokens.',
}

const services = [
  {
    category: 'Basic AI Assistance',
    tagline: 'Starting at 1 token per query',
    color: 'from-primary-500 to-primary-400',
    offerings: [
      {
        name: 'Conversational AI',
        description:
          'Natural language chatbots for customer support, FAQ handling, and general assistance. Multi-language support included.',
        tokens: '1–5 tokens/message',
        features: ['Multi-language support', 'Context-aware responses', 'Custom personality tuning', 'Webhook integrations'],
      },
      {
        name: 'Text Summarization',
        description:
          'Instantly summarize articles, documents, reports, and long-form content into concise, actionable briefs.',
        tokens: '2–10 tokens/document',
        features: ['Adjustable summary length', 'Key point extraction', 'Multi-document synthesis', 'Citation preservation'],
      },
      {
        name: 'Content Generation',
        description:
          'Generate blog posts, marketing copy, emails, and creative content tailored to your brand voice.',
        tokens: '5–20 tokens/piece',
        features: ['Brand voice matching', 'SEO optimization', 'Multiple formats', 'Revision support'],
      },
    ],
  },
  {
    category: 'Advanced Problem-Solving',
    tagline: 'Starting at 10 tokens per task',
    color: 'from-accent-500 to-accent-400',
    offerings: [
      {
        name: 'Data Analysis & Insights',
        description:
          'Upload datasets and receive automated analysis, trend detection, anomaly identification, and actionable recommendations.',
        tokens: '10–100 tokens/analysis',
        features: ['CSV/JSON/SQL ingestion', 'Statistical analysis', 'Trend forecasting', 'Visual report generation'],
      },
      {
        name: 'Code Generation & Review',
        description:
          'Generate production-ready code, review existing codebases for bugs, and get refactoring suggestions across 50+ languages.',
        tokens: '5–50 tokens/task',
        features: ['50+ language support', 'Security scanning', 'Performance optimization', 'Test generation'],
      },
      {
        name: 'Image & Vision AI',
        description:
          'Analyze images, extract text (OCR), classify objects, generate descriptions, and perform visual quality assessment.',
        tokens: '10–30 tokens/image',
        features: ['Object detection', 'OCR text extraction', 'Scene classification', 'Quality assessment'],
      },
    ],
  },
  {
    category: 'Enterprise Integrations',
    tagline: 'Custom token pricing available',
    color: 'from-primary-400 to-accent-400',
    offerings: [
      {
        name: 'Private AI Deployment',
        description:
          'Deploy AI models within your own infrastructure with the same metered pricing. Full data sovereignty and compliance.',
        tokens: 'Volume pricing',
        features: ['On-premise deployment', 'Data sovereignty', 'SLA guarantees', 'Dedicated support'],
      },
      {
        name: 'Workflow Automation',
        description:
          'Connect AI intelligence to your existing tools and workflows. Automate repetitive tasks with intelligent decision-making.',
        tokens: '5–25 tokens/action',
        features: ['500+ app integrations', 'Custom workflow builder', 'Conditional logic', 'Audit logging'],
      },
      {
        name: 'Custom Model Fine-Tuning',
        description:
          'Train AI models on your proprietary data for domain-specific intelligence. Your data stays yours.',
        tokens: 'Project-based',
        features: ['Domain specialization', 'Continuous learning', 'A/B model testing', 'Version management'],
      },
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Every kind of <span className="gradient-text">intelligence</span>, on tap
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            From simple chatbot queries to enterprise-grade data analysis — all metered by
            intelligence tokens and billed by actual usage.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((category) => (
        <section key={category.category} className="py-16 even:bg-dark-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <div className={`inline-block px-4 py-1.5 rounded-full bg-gradient-to-r ${category.color} text-sm font-medium text-white mb-4`}>
                {category.tagline}
              </div>
              <h2 className="text-3xl font-bold">{category.category}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {category.offerings.map((service) => (
                <div
                  key={service.name}
                  className="glass-card p-8 flex flex-col hover:bg-white/10 transition-all"
                >
                  <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-dark-300 text-sm mb-4 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-500/10 text-primary-300 text-sm font-mono">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {service.tokens}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-dark-400"
                      >
                        <svg className="w-4 h-4 text-accent-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* API Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 glow-green">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  One API, <span className="gradient-text">all intelligence</span>
                </h2>
                <p className="text-dark-300 mb-6">
                  A single RESTful API gives you access to every AI capability. Clean, versioned,
                  and documented with SDKs for every major language.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-600 to-accent-500 rounded-xl font-semibold hover:from-accent-500 hover:to-accent-400 transition-all text-dark-950"
                >
                  Request API Access
                </Link>
              </div>
              <div className="bg-dark-950 rounded-xl p-6 font-mono text-sm overflow-x-auto">
                <div className="text-dark-500 mb-2"># Example: Analyze text</div>
                <div>
                  <span className="text-accent-400">curl</span>{' '}
                  <span className="text-primary-300">-X POST</span>{' '}
                  <span className="text-dark-200">https://api.aiutilityhub.com/v1/analyze</span> \
                </div>
                <div className="pl-4">
                  <span className="text-primary-300">-H</span>{' '}
                  <span className="text-accent-300">&quot;Authorization: Bearer $TOKEN&quot;</span> \
                </div>
                <div className="pl-4">
                  <span className="text-primary-300">-d</span>{' '}
                  <span className="text-accent-300">
                    &apos;{`{"input": "Your text here", "type": "sentiment"}`}&apos;
                  </span>
                </div>
                <div className="mt-4 text-dark-500"># Cost: ~3 tokens</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
