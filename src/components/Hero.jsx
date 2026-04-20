export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">
        <div className="hero-badge-dot"></div>
        Now in public beta — 2,400+ teams onboarded
      </div>

      <h1 className="hero-headline">
        Support that<br />
        <em>never clocks out</em>
      </h1>

      <p className="hero-sub">
        Nightrelief is the AI customer support agent that handles tickets, resolves issues, and escalates intelligently — 24/7, at any scale, in any language.
      </p>

      <div className="hero-actions">
        <button className="btn-primary">Deploy for free →</button>
        <button className="btn-ghost">▶ &nbsp;Watch 2-min demo</button>
      </div>

      <div className="terminal">
        <div className="terminal-bar">
          <div className="t-dot r"></div>
          <div className="t-dot y"></div>
          <div className="t-dot g"></div>
          <div className="terminal-title">nightrelief — live session</div>
        </div>
        <div className="terminal-body">
          <div><span className="t-dim">[09:14:02]</span> <span className="t-green">TICKET #4821</span> <span className="t-text">inbound — billing inquiry</span></div>
          <div><span className="t-dim">[09:14:02]</span> <span className="t-green">→</span> <span className="t-text">Fetching account context...</span></div>
          <div><span className="t-dim">[09:14:03]</span> <span className="t-green">→</span> <span className="t-text">Matched: refund_policy_v3, plan_upgrade_flow</span></div>
          <div><span className="t-dim">[09:14:03]</span> <span className="t-green">✓</span> <span className="t-white">Response drafted — confidence 98.4%</span></div>
          <div><span className="t-dim">[09:14:04]</span> <span className="t-green">✓</span> <span className="t-white">Ticket resolved. CSAT predicted: 4.9/5</span></div>
          <div><span className="t-dim">[09:14:04]</span> <span className="t-text">Awaiting next ticket </span><span className="cursor"></span></div>
        </div>
      </div>

      <div className="hero-stats">
        <div>
          <div className="hero-stat-num">94%</div>
          <div className="hero-stat-label">auto-resolution rate</div>
        </div>
        <div>
          <div className="hero-stat-num">&lt;1.2s</div>
          <div className="hero-stat-label">avg. response time</div>
        </div>
        <div>
          <div className="hero-stat-num">140+</div>
          <div className="hero-stat-label">languages supported</div>
        </div>
        <div>
          <div className="hero-stat-num">$0</div>
          <div className="hero-stat-label">to get started</div>
        </div>
      </div>
    </section>
  )
}
