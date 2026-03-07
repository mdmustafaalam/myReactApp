import './Navbar.css'

export default function Navbar({ scrolled }) {
  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__logo">
        <span className="navbar__logo-mark">◆</span>
        <span className="navbar__logo-text">Lumière</span>
      </div>
      <ul className="navbar__links">
        <li><a href="#features">Features</a></li>
        <li><a href="#testimonials">Stories</a></li>
        <li><a href="#cta">Pricing</a></li>
      </ul>
      <div className="navbar__actions">
        <a href="#" className="navbar__login">Sign in</a>
        <a href="#cta" className="navbar__cta">Get started</a>
      </div>
    </nav>
  )
}
