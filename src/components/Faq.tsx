import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from './Reveal'
import { CONTACT_EMAIL, CONTACT_HREF } from '../constants'

const faqs = [
  {
    q: 'Do we need clean data to start?',
    a: 'No. We audit what you have in the first week and build the plumbing to clean and unify it as part of the engagement. Most clients start with data in five places and three formats.',
  },
  {
    q: 'Will this replace my team?',
    a: 'No. We automate the repetitive steps so your people can focus on judgment, relationships, and exceptions. Every workflow keeps a human in the loop where it matters.',
  },
  {
    q: 'What tools do you work with?',
    a: 'The ones you already use. We integrate with CRMs, ERPs, inboxes, spreadsheets, data warehouses, and custom APIs. If it has an API or a webhook, we can connect it.',
  },
  {
    q: 'How fast can we see results?',
    a: 'A working prototype usually appears in the first two weeks. Most production workflows go live between week four and week eight, depending on scope and access.',
  },
  {
    q: 'Who owns what you build?',
    a: 'You do — the workflows, the code, the prompts, and the documentation. We hand everything over and train your team to run and change it.',
  },
  {
    q: 'How do you keep workflows safe?',
    a: 'We use least-privilege access, staged rollouts, evaluation tests, and live monitoring. Sensitive actions always pass through human approval gates.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section faq">
      <div className="container faq-grid">
        <Reveal className="faq-aside">
          <div className="eyebrow">
            <span className="eyebrow-num">06</span> Questions
          </div>
          <h2 className="section-title">
            The things <em>smart teams ask.</em>
          </h2>
          <p>
            Still unsure whether a workflow is worth automating? Tell us how
            your team spends its week and we&apos;ll tell you honestly.
          </p>
          <a className="faq-mail" href={CONTACT_HREF}>
            {CONTACT_EMAIL}
          </a>
        </Reveal>

        <Reveal className="faq-list" delay={120}>
          {faqs.map((item, index) => {
            const isOpen = open === index
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus size={17} />
                  </span>
                </button>
                <div id={`faq-answer-${index}`} className="faq-a">
                  <div className="faq-a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
