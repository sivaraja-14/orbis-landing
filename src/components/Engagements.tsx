import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'

const plans = [
  {
    name: 'Sprint',
    tag: 'Start here',
    price: '$6,500',
    unit: 'fixed scope · 2 weeks',
    desc: 'Find the highest-leverage automation in your business — and see it working.',
    features: [
      'Operations & workflow audit',
      'ROI-ranked opportunity map',
      'One working prototype',
      'Roadmap & business case',
    ],
    cta: 'Start with a Sprint',
    featured: false,
  },
  {
    name: 'Build',
    tag: 'Most popular',
    price: '$24,000',
    unit: 'fixed scope · 6–8 weeks',
    desc: 'We design, build, and ship your first production-grade AI workflow.',
    features: [
      'Everything in Sprint',
      'Custom agents & integrations',
      'Eval suite, guardrails & monitoring',
      'Team training + 30-day support',
    ],
    cta: 'Scope a Build',
    featured: true,
  },
  {
    name: 'Partner',
    tag: 'Ongoing',
    price: '$9,500',
    unit: 'per month · 3-month minimum',
    desc: 'An embedded AI team that keeps finding, shipping, and improving workflows.',
    features: [
      'Dedicated automation pod',
      'Up to 3 workflows per quarter',
      '24/7 monitoring & maintenance',
      'Quarterly roadmap reviews',
    ],
    cta: 'Talk about Partner',
    featured: false,
  },
]

export function Engagements() {
  return (
    <section id="engagements" className="section engagements">
      <div className="container">
        <div className="section-head split">
          <Reveal>
            <div className="eyebrow">
              <span className="eyebrow-num">05</span> Engagements
            </div>
            <h2 className="section-title">
              Pick a starting point. <em>We&apos;ll handle the rest.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lead">
              Clear scopes, senior people, no surprise invoices. Most partners
              start with a Sprint and grow into a Build.
            </p>
          </Reveal>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <Reveal
              key={plan.name}
              className="price-cell"
              delay={index * 100}
            >
              <article
                className={`price-card ${plan.featured ? 'is-featured' : ''}`}
              >
                <div className="price-head">
                  <span className="price-name">{plan.name}</span>
                  <span className="price-tag">{plan.tag}</span>
                </div>
                <div className="price-amount">
                  <span className="price-from">from</span>
                  <span className="price-value">{plan.price}</span>
                </div>
                <span className="price-unit">{plan.unit}</span>
                <p className="price-desc">{plan.desc}</p>
                <ul className="price-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} /> {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                >
                  {plan.cta} <ArrowUpRight size={17} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="pricing-foot">
            Every engagement includes senior operators, fixed scopes, and full
            ownership of everything we build.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
