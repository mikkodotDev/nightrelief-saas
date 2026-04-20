export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer-brand">
          <div className="footer-logo">nightrelief.ai</div>
          <p className="footer-tagline">The AI customer support agent that resolves tickets, not just replies to them. Built for teams who actually care about their customers.</p>
        </div>

        <div>
          <div className="footer-col-title">Product</div>
          <ul className="footer-links">
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Changelog</a></li>
            <li><a href="#">Roadmap</a></li>
            <li><a href="#">Status</a></li>
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Developers</div>
          <ul className="footer-links">
            <li><a href="#">API Reference</a></li>
            <li><a href="#">SDKs</a></li>
            <li><a href="#">Webhooks</a></li>
            <li><a href="#">Integrations</a></li>
            <li><a href="#">Open source</a></li>
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><a href="#">About</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Security</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
        </div>
      </footer>

      <div className="footer-bottom">
        <div className="footer-copy">© 2026 Nightrelief AI, Inc. All rights reserved.</div>
        <div className="footer-copy">SOC 2 Type II · GDPR · CCPA compliant</div>
      </div>
    </>
  )
}
