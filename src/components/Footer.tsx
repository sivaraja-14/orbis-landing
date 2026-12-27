import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { CONTACT_EMAIL, CONTACT_HREF, NAV_LINKS } from '../constants'

const services = [
  'AI agents',
  'Workflow automation',
  'Custom copilots',
  'Data foundations',
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand" aria-label="Orbis home">
              <Logo />
            </a>
            <p>
              An AI workflow agency for teams that would rather build the
              future than chase the busywork.
            </p>
            <span className="footer-loc">Amsterdam · Working worldwide</span>
          </div>

          <div className="footer-col">
            <span className="footer-title">Explore</span>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <span className="footer-title">Services</span>
            {services.map((service) => (
              <a key={service} href="#services">
                {service}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <span className="footer-title">Start a conversation</span>
            <a href={CONTACT_HREF}>
              {CONTACT_EMAIL} <ArrowUpRight size={14} />
            </a>
            <a href="#contact">Book a discovery call</a>
            <span className="footer-note">Replies within one business day.</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Orbis Studio BV. All rights reserved.</span>
          <span className="footer-motto">Built for the age of leverage.</span>
          <a href="#top" className="to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
