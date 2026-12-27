import { Reveal } from './Reveal'

export function Testimonial() {
  return (
    <section className="testimonial" aria-label="Partner story">
      <div className="container testimonial-grid">
        <Reveal className="testimonial-aside">
          <div className="eyebrow">
            <span className="eyebrow-num">04</span> Partner story
          </div>
          <div className="author-badge" aria-hidden="true">
            MC
          </div>
          <p className="aside-note">
            Trusted by operators who measure everything.
          </p>
          <div className="aside-rating">
            <strong>4.9/5</strong>
            <span>average partner rating</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <blockquote className="testimonial-quote">
            “We stopped hiring for the busywork. Six months in, Orbis has
            quietly become the <em>most reliable operator</em> on our team.”
          </blockquote>
          <div className="quote-author">
            <div>
              <strong>Maya Chen</strong>
              <span>COO, Meridian Logistics</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
