export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-inner">
        <div className="testimonials-header">
          <div className="section-label">Customer stories</div>
          <h2 className="section-title">The teams who switched never looked back</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testi-card">
            <div className="testi-stars">★★★★★</div>
            <div className="testi-quote-mark">"</div>
            <div className="testi-text">We went from a 14-hour average response time to under 90 seconds. Our support team now handles edge cases instead of repeating the same answers 40 times a day. Nightrelief changed how we think about customer ops entirely.</div>
            <div className="testi-author">
              <div className="testi-avatar a">SR</div>
              <div>
                <div className="testi-name">Sofia Reyes</div>
                <div className="testi-role">Head of CX · Lattice Co.</div>
              </div>
            </div>
          </div>

          <div className="testi-card">
            <div className="testi-stars">★★★★★</div>
            <div className="testi-quote-mark">"</div>
            <div className="testi-text">The handoff quality blew me away. When Nightrelief escalates to my team, the agent already knows the full context. We're not re-reading tickets. That alone saved us 3 hours per day across our team.</div>
            <div className="testi-author">
              <div className="testi-avatar b">MK</div>
              <div>
                <div className="testi-name">Marcus Kim</div>
                <div className="testi-role">Support Lead · Driftwork</div>
              </div>
            </div>
          </div>

          <div className="testi-card">
            <div className="testi-stars">★★★★★</div>
            <div className="testi-quote-mark">"</div>
            <div className="testi-text">We support users in 18 countries. Before Nightrelief, we had separate agents for different regions. Now one system handles Spanish, Arabic, Japanese, and English tickets with the same quality. It's a genuine game-changer.</div>
            <div className="testi-author">
              <div className="testi-avatar c">AN</div>
              <div>
                <div className="testi-name">Amara Nwosu</div>
                <div className="testi-role">VP Operations · Helio Labs</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
