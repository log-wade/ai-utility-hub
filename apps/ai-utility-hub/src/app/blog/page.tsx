import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog & Resources — AI Utility Hub',
  description:
    'Articles on AI trends, the utility model, metered intelligence, and implications for society, economy, and ethics.',
}

const articles = [
  {
    category: 'Vision',
    title: 'Why AI Will Become a Utility — And Why That Matters',
    excerpt:
      'Electricity was once a luxury. Then it became a utility and transformed civilization. AI is following the same path. Here\'s why the metered model is inevitable and what it means for the future of intelligence.',
    date: 'March 10, 2026',
    readTime: '8 min read',
    featured: true,
  },
  {
    category: 'Economics',
    title: 'The Economics of "Too Cheap to Meter" AI',
    excerpt:
      'As compute costs drop exponentially, AI intelligence is approaching the marginal cost threshold where per-unit pricing becomes negligible. We explore what this means for businesses and consumers.',
    date: 'March 5, 2026',
    readTime: '6 min read',
    featured: true,
  },
  {
    category: 'Ethics',
    title: 'Preventing AI Monopolies: The Case for Utility Regulation',
    excerpt:
      'When a resource becomes essential, concentration of control becomes dangerous. We argue for treating AI infrastructure like a public utility to prevent monopolistic gatekeeping.',
    date: 'February 28, 2026',
    readTime: '10 min read',
    featured: true,
  },
  {
    category: 'Technical',
    title: 'How Token Metering Works: A Technical Deep Dive',
    excerpt:
      'Under the hood of our intelligence token system — how we measure, track, and bill AI consumption with sub-millisecond precision and full transparency.',
    date: 'February 20, 2026',
    readTime: '12 min read',
    featured: false,
  },
  {
    category: 'Society',
    title: 'AI Access and the Global Digital Divide',
    excerpt:
      'Pay-per-use AI could be the great equalizer. How metered intelligence can bridge the gap between well-resourced organizations and underserved communities worldwide.',
    date: 'February 15, 2026',
    readTime: '7 min read',
    featured: false,
  },
  {
    category: 'Industry',
    title: 'From SaaS to AIaaS: The Subscription Model Is Dying',
    excerpt:
      'Fixed-price subscriptions made sense for static software. But AI usage is dynamic, unpredictable, and variable. The utility model is the natural evolution.',
    date: 'February 8, 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    category: 'Tutorial',
    title: 'Getting Started with the AI Utility Hub API',
    excerpt:
      'A step-by-step guide to integrating metered AI intelligence into your application. From API key to production in under 15 minutes.',
    date: 'February 1, 2026',
    readTime: '9 min read',
    featured: false,
  },
  {
    category: 'Research',
    title: 'Benchmarking AI Efficiency: Tokens Per Insight',
    excerpt:
      'We introduce a new metric for measuring AI value — Tokens Per Insight (TPI) — and show how our platform optimizes for maximum intelligence per token consumed.',
    date: 'January 25, 2026',
    readTime: '11 min read',
    featured: false,
  },
  {
    category: 'Policy',
    title: 'GDPR, CCPA, and AI Utilities: A Compliance Framework',
    excerpt:
      'How we ensure full compliance with global privacy regulations while providing metered AI services. Our approach to data protection in a utility model.',
    date: 'January 18, 2026',
    readTime: '8 min read',
    featured: false,
  },
]

const categoryColors: Record<string, string> = {
  Vision: 'bg-primary-500/20 text-primary-300',
  Economics: 'bg-accent-500/20 text-accent-300',
  Ethics: 'bg-purple-500/20 text-purple-300',
  Technical: 'bg-blue-500/20 text-blue-300',
  Society: 'bg-emerald-500/20 text-emerald-300',
  Industry: 'bg-orange-500/20 text-orange-300',
  Tutorial: 'bg-cyan-500/20 text-cyan-300',
  Research: 'bg-pink-500/20 text-pink-300',
  Policy: 'bg-yellow-500/20 text-yellow-300',
}

export default function BlogPage() {
  const featured = articles.filter((a) => a.featured)
  const rest = articles.filter((a) => !a.featured)

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Blog & <span className="gradient-text">Resources</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Insights on AI trends, the utility model, and the future of metered intelligence.
          </p>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Featured</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((article) => (
              <article
                key={article.title}
                className="glass-card p-8 hover:bg-white/10 transition-all flex flex-col group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category] || 'bg-white/10 text-white'}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-dark-500">{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary-300 transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-dark-400 leading-relaxed flex-grow">
                  {article.excerpt}
                </p>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-dark-500">{article.date}</span>
                  <span className="text-sm text-primary-400 group-hover:text-primary-300 transition-colors">
                    Read more →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">All Articles</h2>
          <div className="space-y-4">
            {rest.map((article) => (
              <article
                key={article.title}
                className="glass-card p-6 hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category] || 'bg-white/10 text-white'}`}>
                        {article.category}
                      </span>
                      <span className="text-xs text-dark-500">{article.date}</span>
                      <span className="text-xs text-dark-500">{article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-primary-300 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-dark-400 mt-1">{article.excerpt}</p>
                  </div>
                  <span className="text-primary-400 shrink-0 group-hover:text-primary-300 transition-colors">
                    →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Stay <span className="gradient-text">informed</span>
          </h2>
          <p className="text-dark-300 mb-8">
            Get weekly insights on AI trends, utility pricing updates, and exclusive research delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-grow px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary-500 transition-colors"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold hover:from-primary-500 hover:to-primary-400 transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-dark-500 mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  )
}
