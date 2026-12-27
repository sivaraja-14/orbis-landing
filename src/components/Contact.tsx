import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { CONTACT_EMAIL, CONTACT_HREF } from '../constants'

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-orbit" aria-hidden="true">
              <svg viewBox="0 0 480 480" fill="none">
                <circle cx="240" cy="240" r="192" stroke="#0b0d08" strokeOpacity="0.16" />
                <circle
                  cx="240"
                  cy="240"
                  r="142"
                  stroke="#0b0d08"
                  strokeOpacity="0.28"
                  strokeDasharray="2 10"
                />
                <circle cx="240" cy="240" r="88" stroke="#0b0d08" strokeOpacity="0.5" strokeWidth="1.5" />
                <ellipse
                  cx="240"
                  cy="240"
                  rx="218"
                  ry="82"
                  stroke="#0b0d08"
                  strokeOpacity="0.55"
                  transform="rotate(-28 240 240)"
                />
                <ellipse
                  cx="240"
                  cy="240"
                  rx="218"
                  ry="82"
                  stroke="#0b0d08"
                  strokeOpacity="0.25"
                  transform="rotate(32 240 240)"
                />
                <circle cx="240" cy="240" r="36" fill="#0b0d08" />
                <circle cx="410" cy="160" r="11" fill="#f2efe6" stroke="#0b0d08" strokeWidth="2.5" />
                <circle cx="72" cy="300" r="7" fill="#0b0d08" />
              </svg>
            </div>

            <div className="contact-copy">
              <div className="eyebrow eyebrow-dark">Let&apos;s talk</div>
              <h2 className="contact-title">
                Give your team back its <em>time.</em>
              </h2>
              <p>
                Book a 30-minute discovery call. We&apos;ll map one workflow
                you could automate this quarter — no pitch deck, no obligation.
              </p>
              <div className="contact-actions">
                <a className="btn btn-ink" href={CONTACT_HREF}>
                  Book a discovery call <ArrowUpRight size={18} />
                </a>
                <a className="contact-mail" href={CONTACT_HREF}>
                  or email {CONTACT_EMAIL}
                </a>
              </div>
              <div className="contact-avail">
                <span className="pulse-dot pulse-dot-dark" /> Now booking ·
                January 2027
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
