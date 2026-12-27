import { lazy, Suspense, useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { SceneBoundary } from './SceneBoundary'
import { useInView, usePrefersReducedMotion } from '../hooks'

const PipelineScene = lazy(() => import('../three/PipelineScene'))

const stages = [
  {
    id: 'map',
    k: '01',
    name: 'Map',
    time: 'Week 1',
    desc: 'We embed with your team, shadow the work, and map every handoff, tool, and bottleneck. You get a ranked list of automations with a clear return for each.',
    points: ['Ops & workflow audit', 'ROI-ranked opportunity map', '90-day automation roadmap'],
    metric: '5 days',
    metricLabel: 'to a working opportunity map',
  },
  {
    id: 'design',
    k: '02',
    name: 'Design',
    time: 'Week 2',
    desc: 'We pick the highest-leverage flow and design it end to end — triggers, decisions, human checkpoints, and graceful failure paths.',
    points: ['Future-state blueprint', 'Agent & integration architecture', 'Human-in-the-loop rules'],
    metric: '1 flow',
    metricLabel: 'designed end to end',
  },
  {
    id: 'build',
    k: '03',
    name: 'Build',
    time: 'Weeks 3–6',
    desc: 'Our engineers build in short cycles, test against real edge cases, and wire everything into your stack with monitoring from day one.',
    points: ['Custom agents & integrations', 'Eval suite & guardrails', 'Live observability dashboard'],
    metric: '10 days',
    metricLabel: 'to first working version',
  },
  {
    id: 'run',
    k: '04',
    name: 'Run',
    time: 'Ongoing',
    desc: 'Workflows drift. Models change. We monitor every run, fix issues before you notice, and keep finding the next hour to give back.',
    points: ['24/7 monitoring & alerts', 'Monthly tuning & optimization', 'Quarterly roadmap reviews'],
    metric: '99.6%',
    metricLabel: 'average workflow uptime',
  },
]

export function Process() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>('200px')
  const stage = stages[active]
  const sceneFallback = <div className="pipeline-fallback" aria-hidden="true" />

  useEffect(() => {
    if (paused || !inView || reduced) return
    const id = window.setInterval(
      () => setActive((value) => (value + 1) % stages.length),
      6500,
    )
    return () => window.clearInterval(id)
  }, [paused, inView, reduced, active])

  return (
    <section id="process" className="section process">
      <div className="container">
        <div className="section-head split">
          <Reveal>
            <div className="eyebrow">
              <span className="eyebrow-num">02</span> How we work
            </div>
            <h2 className="section-title">
              From messy handoffs to <em>quiet momentum.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lead">
              Four steps. No forty-page decks. You see something working in the
              first two weeks, and we stay close long after launch.
            </p>
          </Reveal>
        </div>

        <div
          className="process-grid"
          ref={ref}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Reveal className="process-steps">
            <div className="process-tabs">
              {stages.map((item, index) => {
                const selected = index === active
                return (
                  <div
                    key={item.id}
                    className={`process-tab ${selected ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="tab-btn"
                      aria-expanded={selected}
                      aria-controls={`stage-${item.id}`}
                      onClick={() => setActive(index)}
                    >
                      <span className="tab-k">{item.k}</span>
                      <span className="tab-name">{item.name}</span>
                      <span className="tab-time">{item.time}</span>
                    </button>
                    <div
                      id={`stage-${item.id}`}
                      className="tab-detail"
                      aria-hidden={!selected}
                    >
                      <div className="tab-detail-inner">
                        <div className="tab-detail-content">
                          <p>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal className="process-panel-cell" delay={120}>
            <div className="pipeline-panel">
              <div className="pipeline-meta">
                <span>Stage {stage.k} / 04</span>
                <span>{stage.time}</span>
              </div>
              <div className="pipeline-canvas">
                <SceneBoundary fallback={sceneFallback}>
                  <Suspense fallback={sceneFallback}>
                    <PipelineScene stage={active} />
                  </Suspense>
                </SceneBoundary>
              </div>
              <div className="pipeline-caption" key={stage.id}>
                <div>
                  <div className="pipeline-metric">{stage.metric}</div>
                  <div className="pipeline-metric-label">{stage.metricLabel}</div>
                </div>
                <div className="pipeline-points">
                  {stage.points.map((point) => (
                    <span key={point}>
                      <Check size={14} /> {point}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
