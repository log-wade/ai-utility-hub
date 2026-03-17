import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Us — AI Utility Hub',
  description:
    'Our vision for AI as a metered utility. Learn about our mission to make intelligence accessible, affordable, and equitable for everyone.',
}

const team = [
  {
    name: 'Dr. Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former VP of AI at a Fortune 500 tech company. PhD in Machine Learning from Stanford. Passionate about democratizing AI access.',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'CTO & Co-Founder',
    bio: 'Previously led infrastructure at a major cloud provider. Expert in distributed systems and scalable AI deployment.',
  },
  {
    name: 'Dr. Amara Okafor',
    role: 'Chief Ethics Officer',
    bio: 'Leading researcher in AI ethics and policy. Former advisor to the EU AI Act committee. Ensures our platform serves all users equitably.',
  },
  {
    name: 'James Park',
    role: 'VP of Engineering',
    bio: '15 years building high-performance systems. Previously at two successful AI startups. Architect of our token metering infrastructure.',
  },
]

const values = [
  {
    title: 'Abundance Over Scarcity',
    description:
      'We believe AI intelligence should be as abundant and accessible as electricity. Our infrastructure is designed to ensure there is always enough capacity for everyone.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Equitable Access',
    description:
      'No one should be priced out of AI. Our pay-per-use model ensures startups, students, and enterprises all have access to the same intelligence.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Preventing Monopolies',
    description:
      'We actively advocate for open AI infrastructure. Intelligence should be a shared utility, not controlled by a handful of gatekeepers.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Radical Transparency',
    description:
      'Every token consumed is accounted for. Every pricing decision is explained. We publish our cost structures and margins openly.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Making intelligence{' '}
            <span className="gradient-text">too cheap to meter</span>
          </h1>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto">
            Inspired by the vision that AI will become so abundant it transforms from a premium
            product into a basic utility — like electricity, water, or the internet.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <div className="space-y-4 text-dark-300">
                <p>
                  In the early days of electricity, power was a luxury. Only the wealthiest factories
                  and homes had access. Then came the utility model: standardized, metered, and
                  universally accessible. Electricity transformed from a novelty into the backbone of
                  modern civilization.
                </p>
                <p>
                  We believe AI is at that same inflection point. Today, accessing powerful AI
                  requires expensive subscriptions, complex infrastructure, and deep technical
                  expertise. Tomorrow, it should be as simple as flipping a switch.
                </p>
                <p>
                  AI Utility Hub is building that future. Our metered intelligence token system lets
                  anyone — from a student in Lagos to an enterprise in London — access exactly the AI
                  capability they need, when they need it, at a price that reflects actual usage.
                </p>
              </div>
            </div>
            <div className="glass-card p-8 glow-blue">
              <blockquote className="text-lg italic text-dark-200 mb-4">
                &ldquo;In the future, AI will be so cheap and abundant that we&apos;ll look back on
                the idea of rationing it the same way we now look at the idea of rationing
                electricity.&rdquo;
              </blockquote>
              <p className="text-sm text-dark-400">
                — Inspired by Sam Altman&apos;s vision of AI abundance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Token System */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The <span className="gradient-text">Token System</span>
            </h2>
            <p className="text-dark-300 max-w-2xl mx-auto">
              Intelligence tokens are the universal unit of AI consumption. Think of them like
              kilowatt-hours for your brain power.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">1 Token</div>
              <p className="text-dark-300 text-sm">
                = One unit of AI processing. Simple queries cost 1-10 tokens. Complex analysis
                might use 100-1,000 tokens.
              </p>
            </div>
            <div className="glass-card p-8 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">Real-Time</div>
              <p className="text-dark-300 text-sm">
                Token consumption is tracked in real-time. You can set budgets, alerts, and
                hard limits to control costs.
              </p>
            </div>
            <div className="glass-card p-8 text-center">
              <div className="text-4xl font-bold gradient-text mb-2">Universal</div>
              <p className="text-dark-300 text-sm">
                One token system for all services — text, image, code, analysis. No need to
                manage multiple subscriptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.title} className="glass-card p-8 flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-accent-400">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-dark-300">
              Building the utility grid for intelligence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="glass-card p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-primary-400 mb-3">{member.role}</p>
                <p className="text-xs text-dark-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark-900/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Join us in building the <span className="gradient-text">intelligence grid</span>
          </h2>
          <p className="text-dark-300 mb-8">
            Whether you&apos;re a developer, business, or just curious — there&apos;s a place for
            you in the future of metered intelligence.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-semibold hover:from-primary-500 hover:to-primary-400 transition-all"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}
