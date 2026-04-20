import { useState } from 'react'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-inner">
        <div className="pricing-header">
          <div className="section-label">Pricing</div>
          <h2 className="section-title">Start free. Scale without friction.</h2>
          <p className="section-sub">No seat taxes. No hidden usage fees. Pay for what your business actually needs.</p>

          <div className="pricing-toggle">
            <span className="toggle-label">Monthly</span>
            <div
              className={`toggle-track ${isAnnual ? 'on' : ''}`}
              onClick={() => setIsAnnual(!isAnnual)}
            >
              <div className="toggle-thumb"></div>
            </div>
            <span className="toggle-label">Annual</span>
            <span className="toggle-save">Save 20%</span>
          </div>
        </div>

        <div className="pricing-grid">
          {/* Free */}
          <div className="price-card">
            <div className="price-tier">Free</div>
            <div className="price-amount"><span className="price-free">$0</span></div>
            <div className="price-period">forever, no card needed</div>
            <div className="price-desc">For solo founders and small teams validating their support workflow.</div>
            <ul className="price-features">
              <li>250 tickets / month</li>
              <li>1 inbox channel</li>
              <li>Knowledge base (up to 50 docs)</li>
              <li>Basic analytics</li>
              <li className="muted">Custom AI training</li>
              <li className="muted">Multi-language</li>
              <li className="muted">API access</li>
            </ul>
            <button className="price-btn">Get started free</button>
          </div>

          {/* Starter */}
          <div className="price-card">
            <div className="price-tier">Starter</div>
            <div className="price-amount"><sup>$</sup>49</div>
            <div className="price-period">per month, billed annually</div>
            <div className="price-desc">For growing teams ready to automate repetitive support volume.</div>
            <ul className="price-features">
              <li>2,500 tickets / month</li>
              <li>3 inbox channels</li>
              <li>Unlimited knowledge base</li>
              <li>Full analytics + CSAT</li>
              <li>Multi-language (20 langs)</li>
              <li className="muted">Custom AI training</li>
              <li className="muted">API access</li>
            </ul>
            <button className="price-btn">Start Starter</button>
          </div>

          {/* Pro (featured) */}
          <div className="price-card featured">
            <div className="price-popular">Most popular</div>
            <div className="price-tier" style={{ color: 'var(--green)' }}>Pro</div>
            <div className="price-amount"><sup>$</sup>149</div>
            <div className="price-period">per month, billed annually</div>
            <div className="price-desc">For teams serious about resolution quality and coverage at scale.</div>
            <ul className="price-features">
              <li>15,000 tickets / month</li>
              <li>7 inbox channels</li>
              <li>Custom AI training</li>
              <li>140+ languages</li>
              <li>Advanced routing rules</li>
              <li>API access + webhooks</li>
              <li>Priority support (4h SLA)</li>
            </ul>
            <button className="price-btn primary">Start Pro →</button>
          </div>

          {/* Enterprise */}
          <div className="price-card">
            <div className="price-tier">Enterprise</div>
            <div className="price-amount" style={{ fontSize: '1.6rem', marginTop: '0.4rem', color: 'var(--text-2)' }}>Custom</div>
            <div className="price-period">volume · SLA · compliance</div>
            <div className="price-desc">For large orgs with specific security, compliance, and volume requirements.</div>
            <ul className="price-features">
              <li>Unlimited tickets</li>
              <li>Unlimited channels</li>
              <li>Dedicated AI model fine-tuning</li>
              <li>SOC 2, GDPR, HIPAA</li>
              <li>SSO + SCIM + audit logs</li>
              <li>Dedicated success manager</li>
              <li>1h SLA · uptime guarantee</li>
            </ul>
            <button className="price-btn">Talk to sales</button>
          </div>
        </div>
      </div>
    </section>
  )
}
