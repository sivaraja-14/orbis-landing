import { Check } from 'lucide-react'
import { Reveal } from './Reveal'

function MeridianArt() {
  return (
    <div className="project-art art-meridian">
      <svg
        className="art-svg"
        viewBox="0 0 640 380"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="merGlow" cx="72%" cy="22%" r="75%">
            <stop offset="0%" stopColor="#d4ff4f" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#d4ff4f" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#d4ff4f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="merLine" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff8b57" />
            <stop offset="48%" stopColor="#f2efe6" />
            <stop offset="100%" stopColor="#d4ff4f" />
          </linearGradient>
          <pattern id="merDots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#f2efe6" opacity="0.16" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#merGlow)" />
        <rect width="640" height="380" fill="url(#merDots)" />
        <path
          d="M-20 300 C 90 250, 130 120, 250 138 S 360 300, 472 214 S 560 70, 680 46"
          fill="none"
          stroke="#f2efe6"
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        <path
          d="M30 70 C 130 110, 190 60, 300 92 S 430 160, 520 92 S 600 30, 650 56"
          fill="none"
          stroke="#f2efe6"
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />
        <path
          d="M-10 186 C 110 186, 196 246, 300 232 S 430 110, 510 132 S 590 236, 660 206"
          fill="none"
          stroke="#f2efe6"
          strokeOpacity="0.13"
          strokeWidth="1.5"
          strokeDasharray="3 8"
        />
        <path
          d="M68 312 C 128 268, 178 300, 228 252 S 310 218, 356 168 S 436 150, 492 112 S 540 64, 590 54"
          fill="none"
          stroke="url(#merLine)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="68" cy="312" r="22" fill="#d4ff4f" opacity="0.1" />
        <circle cx="68" cy="312" r="8" fill="#0b0d0b" stroke="#d4ff4f" strokeWidth="3" />
        <circle cx="228" cy="252" r="7" fill="#d4ff4f" />
        <circle cx="228" cy="252" r="14" fill="none" stroke="#d4ff4f" strokeOpacity="0.35" />
        <circle cx="356" cy="168" r="6" fill="#f2efe6" />
        <circle cx="492" cy="112" r="8" fill="#0b0d0b" stroke="#f2efe6" strokeWidth="2.5" />
        <circle cx="590" cy="54" r="28" fill="#d4ff4f" opacity="0.12" />
        <circle cx="590" cy="54" r="17" fill="none" stroke="#d4ff4f" strokeOpacity="0.45" />
        <circle cx="590" cy="54" r="9" fill="#d4ff4f" />
      </svg>
      <div className="art-chip art-chip-tl">
        <span className="pulse-dot" /> Live dispatch · 1,200 shipments/day
      </div>
      <div className="art-stat">
        <span className="art-stat-num">68%</span>
        <span className="art-stat-label">
          faster response
          <br />
          time
        </span>
      </div>
    </div>
  )
}

function HalcyonArt() {
  return (
    <div className="project-art art-halcyon">
      <svg
        className="art-svg"
        viewBox="0 0 640 380"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#16130f">
          <circle cx="470" cy="150" r="60" strokeOpacity="0.2" />
          <circle cx="470" cy="150" r="112" strokeOpacity="0.14" />
          <circle cx="470" cy="150" r="164" strokeOpacity="0.09" />
          <circle cx="470" cy="150" r="216" strokeOpacity="0.06" />
        </g>
        <circle cx="470" cy="150" r="42" fill="#16130f" />
        <circle cx="470" cy="150" r="58" fill="none" stroke="#16130f" strokeWidth="2" />
        <path
          d="M470 92 A58 58 0 0 1 528 150"
          stroke="#ff7a45"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="470" cy="150" r="13" fill="#ff7a45" />
        <circle cx="350" cy="312" r="5" fill="#16130f" opacity="0.55" />
        <circle cx="590" cy="286" r="7" fill="#16130f" opacity="0.3" />
      </svg>
      <div className="halcyon-card">
        <div className="hc-top">
          <span>Claim intake</span>
          <span>#4082</span>
        </div>
        <div className="hc-title">Prior authorisation</div>
        <div className="hc-rows">
          <div>
            <Check size={13} /> Documents verified
          </div>
          <div>
            <Check size={13} /> Policy matched
          </div>
          <div>
            <Check size={13} /> Approved in 41 sec
          </div>
        </div>
      </div>
      <div className="halcyon-stamp">
        <span>11,000</span>
        <small>admin hours returned</small>
      </div>
    </div>
  )
}

function FormaArt() {
  return (
    <div className="project-art art-forma">
      <div className="forma-grid" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="forma-top">
        <span>Forma Finance</span>
        <span>Month-end · Live</span>
      </div>
      <div className="forma-card" aria-hidden="true">
        <div className="forma-card-title">Close status</div>
        <div>
          <Check size={13} />
          <span>1,284 transactions matched</span>
        </div>
        <div>
          <Check size={13} />
          <span>92% auto-reconciled</span>
        </div>
        <div className="is-warn">
          <span className="row-dot" />
          <span>3 exceptions for review</span>
        </div>
      </div>
      <div className="forma-copy">
        <span className="forma-kicker">Four-day close, compressed</span>
        <div className="forma-big">
          6<span>h</span>
        </div>
      </div>
    </div>
  )
}

const projects = [
  {
    id: 'meridian',
    client: 'Meridian Logistics',
    sector: 'Logistics · 2026',
    title: 'Dispatch that thinks three steps ahead.',
    summary:
      'An AI dispatch layer reads every incoming request, weighs 14 constraints, and routes 1,200 daily shipments without a human in the loop.',
    stats: [
      ['68%', 'faster response time'],
      ['$1.4M', 'saved per year'],
    ],
    art: <MeridianArt />,
  },
  {
    id: 'halcyon',
    client: 'Halcyon Health',
    sector: 'Healthcare · 2025',
    title: 'Claims, without the paperwork.',
    summary:
      'Prior authorisations now arrive pre-checked and policy-matched. Nurses spend their time on patients, not portals.',
    stats: [
      ['11,000', 'admin hours returned'],
      ['99.2%', 'intake accuracy'],
    ],
    art: <HalcyonArt />,
  },
  {
    id: 'forma',
    client: 'Forma Finance',
    sector: 'Fintech · 2025',
    title: 'A four-day close, finished in six hours.',
    summary:
      'Reconciliation agents match transactions across five ledgers, chase the exceptions, and hand finance a clean close package.',
    stats: [
      ['92%', 'auto-reconciled'],
      ['6 hrs', 'to close the books'],
    ],
    art: <FormaArt />,
  },
]

export function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="section-head split">
          <Reveal>
            <div className="eyebrow">
              <span className="eyebrow-num">03</span> Selected work
            </div>
            <h2 className="section-title">
              Systems that quietly <em>change the numbers.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lead">
              We don&apos;t sell hours or pilots that go nowhere. Every
              engagement ships a workflow that runs in production — and shows
              up on the bottom line.
            </p>
          </Reveal>
        </div>

        <div className="work-projects">
          {projects.map((project, index) => (
            <Reveal key={project.id} className="work-cell" delay={index * 110}>
              <article className="project">
                {project.art}
                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.client}</span>
                    <span>{project.sector}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-stats">
                    {project.stats.map(([value, label]) => (
                      <div className="project-stat" key={label}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
