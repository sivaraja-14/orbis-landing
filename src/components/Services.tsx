import { Bot, Check, Database, MessageSquareText, Sparkles, Workflow } from 'lucide-react'
import { Reveal } from './Reveal'

function AgentConsole() {
  return (
    <div className="agent-console" aria-hidden="true">
      <div className="console-bar">
        <span className="console-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="console-name">ops-agent / invoice-intake</span>
        <span className="console-live">
          <i /> Running
        </span>
      </div>
      <div className="console-prompt">
        <span className="console-caret">›</span>
        Review today&apos;s supplier invoices and flag anything unusual.
      </div>
      <div className="console-rows">
        <div className="console-row is-done">
          <Check size={14} />
          <span>Read &amp; extract 148 invoices</span>
          <span className="console-meta">18.2s</span>
        </div>
        <div className="console-row is-done">
          <Check size={14} />
          <span>Matched against purchase orders</span>
          <span className="console-meta">146 / 148</span>
        </div>
        <div className="console-row is-active">
          <span className="row-spinner" />
          <span>Flagging 2 exceptions for review</span>
          <span className="console-meta">Now</span>
        </div>
        <div className="console-row is-pending">
          <span className="row-dot" />
          <span>Post approved bills to NetSuite</span>
          <span className="console-meta">Queued</span>
        </div>
      </div>
    </div>
  )
}

function StackVisual() {
  return (
    <div className="stack-visual" aria-hidden="true">
      <div className="stack-row">
        <span className="app-dot dot-a">S</span>
        <span>New invoice received</span>
        <span className="stack-tag">Trigger</span>
      </div>
      <div className="stack-link">
        <span />
      </div>
      <div className="stack-row">
        <span className="app-dot dot-b">AI</span>
        <span>Extract, validate &amp; route</span>
        <span className="stack-tag">Agent</span>
      </div>
      <div className="stack-link">
        <span style={{ animationDelay: '1.1s' }} />
      </div>
      <div className="stack-row">
        <span className="app-dot dot-c">✓</span>
        <span>Synced to ERP + Slack alert</span>
        <span className="stack-tag">Done</span>
      </div>
    </div>
  )
}

function CopilotVisual() {
  return (
    <div className="copilot-visual" aria-hidden="true">
      <div className="chat-bubble chat-user">What&apos;s blocking the Q3 rollout?</div>
      <div className="chat-bubble chat-ai">
        <span className="chat-ai-label">
          <Sparkles size={13} /> Orbis copilot
        </span>
        <p>
          Two vendor contracts are unsigned, and the API migration is waiting
          on staging access.
        </p>
        <div className="chat-sources">
          <span>Contracts (4)</span>
          <span>Jira</span>
          <span>Slack</span>
        </div>
      </div>
    </div>
  )
}

function DataVisual() {
  return (
    <div className="data-visual" aria-hidden="true">
      <div className="df-side">
        <span className="df-label">Sources</span>
        <span className="df-chip">CRM</span>
        <span className="df-chip">Billing</span>
        <span className="df-chip">Docs</span>
      </div>
      <div className="df-pipe">
        <i />
        <i />
        <i />
      </div>
      <div className="df-hub">
        <span className="df-ring" />
        <span className="df-ring df-ring-2" />
        <span className="df-hub-text">
          Unified
          <br />
          context
        </span>
      </div>
      <div className="df-pipe df-pipe-rev">
        <i />
        <i />
        <i />
      </div>
      <div className="df-side">
        <span className="df-label">Outputs</span>
        <span className="df-chip df-chip-on">Agents</span>
        <span className="df-chip df-chip-on">Reports</span>
        <span className="df-chip df-chip-on">Copilots</span>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-head split">
          <Reveal>
            <div className="eyebrow">
              <span className="eyebrow-num">01</span> Capabilities
            </div>
            <h2 className="section-title">
              Built for the work you&apos;d <em>rather not do.</em>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lead">
              Most teams don&apos;t need more tools — they need a nervous
              system that connects them. We design AI that fits how your
              business already works, then make it run without drama.
            </p>
          </Reveal>
        </div>

        <div className="bento">
          <Reveal className="svc-cell svc-wide">
            <article className="svc-card">
              <div className="svc-top">
                <span className="svc-tag">01 / Agents</span>
                <span className="svc-icon">
                  <Bot size={20} />
                </span>
              </div>
              <h3 className="svc-title">
                Digital teammates, <em>not more headcount.</em>
              </h3>
              <p className="svc-desc">
                We build AI agents that read documents, triage requests, update
                your CRM, and know exactly when to ask a human.
              </p>
              <AgentConsole />
            </article>
          </Reveal>

          <Reveal className="svc-cell svc-narrow" delay={100}>
            <article className="svc-card">
              <div className="svc-top">
                <span className="svc-tag">02 / Orchestration</span>
                <span className="svc-icon">
                  <Workflow size={20} />
                </span>
              </div>
              <h3 className="svc-title">
                Your whole stack, <em>finally in sync.</em>
              </h3>
              <p className="svc-desc">
                We wire your apps into reliable, observable workflows that hand
                off work without the human glue.
              </p>
              <StackVisual />
            </article>
          </Reveal>

          <Reveal className="svc-cell svc-narrow">
            <article className="svc-card">
              <div className="svc-top">
                <span className="svc-tag">03 / Copilots</span>
                <span className="svc-icon">
                  <MessageSquareText size={20} />
                </span>
              </div>
              <h3 className="svc-title">
                Answers that <em>know your business.</em>
              </h3>
              <p className="svc-desc">
                Private assistants trained on your docs, tickets, and data —
                embedded right where your team already works.
              </p>
              <CopilotVisual />
            </article>
          </Reveal>

          <Reveal className="svc-cell svc-wide" delay={100}>
            <article className="svc-card">
              <div className="svc-top">
                <span className="svc-tag">04 / Data foundations</span>
                <span className="svc-icon">
                  <Database size={20} />
                </span>
              </div>
              <h3 className="svc-title">
                Clean data in. <em>Confident decisions out.</em>
              </h3>
              <p className="svc-desc">
                We unify scattered sources into one dependable foundation, so
                every model, report, and agent works from the same truth.
              </p>
              <DataVisual />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
