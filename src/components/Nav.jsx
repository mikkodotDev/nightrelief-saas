export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">
        <div className="nav-logo-dot"></div>
        nightrelief.ai
      </div>
      <ul className="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#testimonials">Stories</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#">Docs</a></li>
      </ul>
      <button className="nav-cta">Start free</button>
    </nav>
  )
}
