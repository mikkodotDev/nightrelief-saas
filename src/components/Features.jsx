import {
  FaBrain,
  FaBolt,
  FaGlobe,
  FaBroadcastTower,
  FaChartBar,
  FaLock,
} from "react-icons/fa";

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="features-inner">
        <div className="features-header">
          <div className="section-label">Capabilities</div>
          <h2 className="section-title">
            Built for real support teams,
            <br />
            not demo videos
          </h2>
          <p className="section-sub">
            Every feature is designed around the messy reality of customer
            support — not the clean, scripted version.
          </p>
        </div>

        <div className="features-grid">
          {/* Spotlight card */}
          <div className="feat-card feat-spotlight">
            <div className="feat-content">
              <div className="feat-icon">
                <FaBrain color="#8B5CF6" />
              </div>
              <div className="feat-title">Context-aware resolution engine</div>
              <div className="feat-desc">
                Nightrelief reads your docs, your product, and your past tickets
                to give answers that actually make sense — not boilerplate. The
                more it runs, the smarter it gets.
              </div>
              <span className="feat-tag">Learns continuously</span>
            </div>
            <div className="feat-terminal-mini">
              <div className="chat-wrap">
                <div>
                  <div className="chat-label t-dim">USER</div>
                  <div className="chat-bubble chat-user">
                    My payment failed but I was still charged twice?
                  </div>
                </div>
                <div>
                  <div className="chat-label t-dim">NIGHTRELIEF</div>
                  <div className="chat-bubble chat-ai">
                    I can see both charges on your account. I've already
                    initiated a refund for the duplicate — it'll appear within
                    3–5 days. I've also applied a $10 credit for the
                    inconvenience. Anything else I can fix?
                  </div>
                </div>
                <div>
                  <div className="chat-label t-dim">USER</div>
                  <div className="chat-bubble chat-user">
                    Wow, that was fast. Thank you!
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="feat-card">
            <div className="feat-icon">
              <FaBolt color="#F59E0B" />
            </div>
            <div className="feat-title">Instant escalation routing</div>
            <div className="feat-desc">
              When a ticket needs a human, Nightrelief routes it to the right
              team member with full context attached — no ticket re-reading.
            </div>
            <span className="feat-tag">Zero dropped handoffs</span>
          </div>

          <div className="feat-card">
            <div className="feat-icon">
              <FaGlobe color="#10B981" />
            </div>
            <div className="feat-title">140+ language support</div>
            <div className="feat-desc">
              Reply in your customer's language automatically. No configuration,
              no translation plugins, no delay.
            </div>
            <span className="feat-tag">Auto-detected</span>
          </div>

          <div className="feat-card">
            <div className="feat-icon">
              <FaBroadcastTower color="#3B82F6" />
            </div>
            <div className="feat-title">Omnichannel inbox</div>
            <div className="feat-desc">
              Email, live chat, Slack, WhatsApp, and your own API — one unified
              queue, one agent handling it all.
            </div>
            <span className="feat-tag">7 channels</span>
          </div>

          <div className="feat-card">
            <div className="feat-icon">
              <FaChartBar color="#EC4899" />
            </div>
            <div className="feat-title">Real-time analytics</div>
            <div className="feat-desc">
              CSAT scores, resolution rates, volume trends, and topic clusters.
              Know what's breaking before your customers escalate it.
            </div>
            <span className="feat-tag">Live dashboard</span>
          </div>

          <div className="feat-card">
            <div className="feat-icon">
              <FaLock color="#EF4444" />
            </div>
            <div className="feat-title">Enterprise-grade security</div>
            <div className="feat-desc">
              SOC 2 Type II certified. GDPR ready. All customer data stays in
              your region. SSO, audit logs, and role-based access included.
            </div>
            <span className="feat-tag">SOC 2 · GDPR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
