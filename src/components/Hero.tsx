import { lazy, Suspense } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { CountUp } from './CountUp'
import { SceneBoundary } from './SceneBoundary'

const HeroScene = lazy(() => import('../three/HeroScene'))

const bars = [34, 48, 40, 62, 54, 74, 68, 92]

const sceneFallback = (
  <div className="scene-fallback">
    <div className="fallback-orb" />
  </div>
)

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow hero-anim">
            <span className="pulse-dot" />
            AI workflow agency
            <span className="eyebrow-slash">/</span>
            <span className="eyebrow-dim">for ambitious teams</span>
          </div>

          <h1 className="hero-title">
            <span className="line">
              <span>Work that</span>
            </span>
            <span className="line">
              <span>
                runs <em>itself.</em>
              </span>
            </span>
          </h1>

          <p className="hero-lead hero-anim">
            Orbis designs AI workflows that connect your tools, make smart
            decisions, and quietly handle the busywork — so your team gets its
            time back.
          </p>

          <div className="hero-actions hero-anim">
            <a href="#contact" className="btn btn-primary">
              Book a discovery call <ArrowUpRight size={18} />
            </a>
            <a href="#work" className="btn btn-ghost">
              Explore our work <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-stats hero-anim">
            <div className="hero-stat">
              <div className="stat-value">
                <CountUp value={42} suffix=" hrs" />
              </div>
              <div className="stat-label">given back per team, every week</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value">
                <CountUp value={3.2} decimals={1} suffix="×" />
              </div>
              <div className="stat-label">faster cycle times across ops</div>
            </div>
            <div className="hero-stat">
              <div className="stat-value">
                <CountUp value={98.6} decimals={1} suffix="%" />
              </div>
              <div className="stat-label">average workflow accuracy</div>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual-glow" />
          <span className="orbit-label">ORB–01 / Orchestrator</span>
          <div className="hero-canvas-wrap">
            <SceneBoundary fallback={sceneFallback}>
              <Suspense fallback={sceneFallback}>
                <HeroScene />
              </Suspense>
            </SceneBoundary>
          </div>

          <div className="float-card card-workflow">
            <div className="fc-head">
              <span className="fc-live">
                <span className="pulse-dot" /> Live workflow
              </span>
              <span className="fc-mono">WF–014</span>
            </div>
            <div className="fc-title">Invoice intake</div>
            <div className="fc-steps">
              <span className="fc-step done">Extract</span>
              <i />
              <span className="fc-step done">Validate</span>
              <i />
              <span className="fc-step active">Approve</span>
              <i />
              <span className="fc-step">Post</span>
            </div>
            <div className="fc-progress">
              <span />
            </div>
            <div className="fc-foot">
              <span>Running 24/7</span>
              <span className="fc-time">00:01:12</span>
            </div>
          </div>

          <div className="float-card card-metric">
            <div className="fc-mono">Time returned / week</div>
            <div className="metric-big">
              42<span>hrs</span>
            </div>
            <div className="metric-bars">
              {bars.map((height, index) => (
                <span
                  key={index}
                  style={{
                    height: `${height}%`,
                    animationDelay: `${0.9 + index * 0.07}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
