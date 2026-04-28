export default function Navbar({ onLogin, onRegister }) {
  return (
    <nav>
      <div className="nav-logo">
        <div className="nav-logo-icon">🎓</div>
        KLU WorkSpace
      </div>
      <div className="nav-links">
        <a href="#how">How It Works</a>
        <a href="#pricing">Pricing</a>
        <a href="#blog">Blog</a>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn-ghost" onClick={onLogin}>Sign In</button>
        <button className="btn-purple" onClick={onRegister}>Get Started</button>
      </div>
    </nav>
  )
}