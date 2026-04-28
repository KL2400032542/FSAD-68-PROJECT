import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Blob from '../components/Blob.jsx'
import Modal from '../components/Modal.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

// ✅ FIXED: Moved outside component so they don't remount on every keystroke
const FInp = ({ label, type = 'text', ...p }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <input type={type} className="form-input" {...p} />
  </div>
)
const FSel = ({ label, children, ...p }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <select className="form-input" {...p}>{children}</select>
  </div>
)

export default function LandingPage({ onLogin, allUsers, setAllUsers }) {
  const [yearly, setYearly] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showReg, setShowReg] = useState(false)
  const [lf, setLF] = useState({ un: '', pw: '', err: '' })
  const [rf, setRF] = useState({ name: '', un: '', email: '', pw: '', pw2: '', role: 'Student', err: '' })

  const doLogin = () => {
    const u = allUsers.find(x => x.un === lf.un && x.pw === lf.pw)
    if (u) { onLogin(u); setShowLogin(false) }
    else setLF({ ...lf, err: 'Invalid username or password.' })
  }

  const doReg = async () => {
    if (!rf.name || !rf.un || !rf.email || !rf.pw) {
      setRF({ ...rf, err: 'All fields required.' })
      return
    }
  
    if (rf.pw !== rf.pw2) {
      setRF({ ...rf, err: 'Passwords do not match.' })
      return
    }
  
    if (rf.pw.length < 6) {
      setRF({ ...rf, err: 'Password min 6 characters.' })
      return
    }
  
    const nu = {
      name: rf.name,
      un: rf.un,
      email: rf.email,
      role: rf.role,
      pw: rf.pw
    }
  
    const res = await fetch('http://localhost:8081/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nu)
    })
  
    const data = await res.json()
  
    if (res.ok) {
      setAllUsers([...allUsers, data])
      onLogin(data)
      setShowReg(false)
    } else {
      setRF({ ...rf, err: data.error })
    }
  }

  const plans = [
    {
      label: 'FREE', price: 0, period: 'Free forever', featured: false,
      feats: ['Basic AI-generated designs', 'Access to customisation tools', 'Standard templates library', '5 projects per month']
    },
    {
      label: 'BASIC', price: yearly ? 11.99 : 14.99, period: 'Billed Monthly', featured: true,
      feats: ['Advanced AI-generated designs', 'Full access to customisation tools', 'Premium templates library', 'Unlimited projects', 'Real-time collaboration', 'Priority email support']
    },
    {
      label: 'PRO', price: yearly ? 23.99 : 29.99, period: 'Billed Monthly', featured: false,
      feats: ['All features in Pro Plan', 'Dedicated account manager', 'Custom AI solutions', 'Onboarding and training', '24/7 priority support', 'Advanced analytics', 'Secure cloud storage']
    },
  ]

  const blogs = [
    { date: 'Apr 8, 2022', read: '6 min read', title: 'Starting and Growing a Career in Web Design', g: 'linear-gradient(135deg,#1e1b4b,#4c1d95)' },
    { date: 'Mar 15, 2022', read: '5 min read', title: 'Create a Landing Page That Performs Great', g: 'linear-gradient(135deg,#3b0764,#7e22ce)' },
    { date: 'Feb 28, 2022', read: '7 min read', title: 'How Can Designers Prepare for the Future?', g: 'linear-gradient(135deg,#1e1b4b,#6b21a8)' },
  ]

  const logos = ['Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum', 'Logoipsum']

  return (
    <>
      <Navbar onLogin={() => setShowLogin(true)} onRegister={() => setShowReg(true)} />

      {/* HERO */}
      <section className="hero">
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 70% 50%,rgba(139,92,246,0.12) 0%,transparent 70%)' }} />
        <div className="hero-content fade-up" style={{ maxWidth: 560, position: 'relative', zIndex: 1 }}>
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            AI-Powered Student Portal
          </div>
          <h1>Your <span className="accent">AI-Powered</span> Work Manager</h1>
          <p className="hero-sub">
            Unlock your potential. Seamlessly find jobs, track hours, and manage your campus work life.
          </p>
          <div className="hero-actions">
            <button className="btn-purple" style={{ padding: '13px 28px', fontSize: 15 }} onClick={() => setShowReg(true)}>
              Get Started
            </button>
            <span className="hero-link" onClick={() => setShowLogin(true)}>Sign In →</span>
          </div>
        </div>
        <div className="hero-visual">
          <Blob size={460} style={{ animation: 'float 6s ease-in-out infinite' }} />
        </div>
      </section>

      {/* LOGOS */}
      <div className="logos-section">
        <div className="logos-track">
          {[...logos, ...logos].map((l, i) => (
            <div className="logo-item" key={i}>◈ {l}</div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="section-tag">How It Works</div>
        <h2 className="section-h2">Unleash Your <span className="accent">Creativity</span></h2>
        <p className="section-sub">Follow these simple steps to turn your campus work vision into reality.</p>
        <div className="hiw-grid">
          {[
            { icon: '📤', title: 'Upload Brief', desc: 'Share your skills and let our AI understand your career goals.', n: '01' },
            { icon: '⚡', title: 'Match Jobs', desc: 'Our AI crafts unique job matches tailored to your profile.', n: '02' },
            { icon: '🚀', title: 'Start Working', desc: 'Accept offers, log hours, and build your professional portfolio.', n: '03' },
          ].map((h, i) => (
            <div className="hiw-card fade-up" style={{ animationDelay: `${i * 0.15}s` }} key={i}>
              <div className="hiw-num">{h.n}</div>
              <div className="hiw-icon">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ background: '#0d0d0d' }}>
        <div className="section-tag">Pricing</div>
        <h2 className="section-h2">Affordable Plans for<br /><span className="accent">Every Need</span></h2>
        <p className="section-sub" style={{ marginBottom: 36 }}>Choose the perfect plan for your academic journey.</p>
        <div className="pricing-toggle">
          <span className={`toggle-label ${!yearly ? 'active' : ''}`}>Monthly</span>
          <div className="toggle-switch" onClick={() => setYearly(!yearly)}>
            <div className={`toggle-knob ${yearly ? 'right' : ''}`} />
          </div>
          <span className={`toggle-label ${yearly ? 'active' : ''}`}>Yearly</span>
          {yearly && <span style={{ fontSize: 12, color: '#34d399', fontWeight: 600, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 999, padding: '3px 10px' }}>Save 20%</span>}
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div className={`price-card ${p.featured ? 'featured' : ''}`} key={i}>
              <div className="price-label">{p.label}</div>
              <div className="price-amount">{p.price === 0 ? '$0' : `$${p.price}`}<span style={{ fontSize: 18, fontWeight: 400 }}>/m</span></div>
              <div className="price-period">{p.period}</div>
              <div className="price-divider" />
              <ul className="price-features">
                {p.feats.map((f, j) => (
                  <li className="price-feat" key={j}>
                    <span className="price-feat-icon">✓</span>{f}
                  </li>
                ))}
              </ul>
              <button
                className={`price-btn ${p.featured ? 'price-btn-featured' : 'price-btn-default'}`}
                onClick={() => setShowReg(true)}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section id="blog">
        <div className="section-tag">Blog</div>
        <h2 className="section-h2">Stay Inspired with Our<br />Latest <span className="accent">Insights</span></h2>
        <p className="section-sub">The latest trends, tips, and insights in campus careers and AI.</p>
        <div className="blog-grid">
          {blogs.map((b, i) => (
            <div className="blog-card" key={i}>
              <div className="blog-img" style={{ background: b.g }}>
                <Blob size={260} style={{ opacity: 0.85, animationDelay: `${i * 2}s` }} />
              </div>
              <div className="blog-meta"><span>{b.date}</span><span>{b.read}</span></div>
              <div className="blog-title">{b.title}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="btn-purple-outline">Read More</button>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <div style={{ position: 'absolute', right: -60, top: -60, width: 400, height: 400, background: 'radial-gradient(circle,rgba(139,92,246,0.25) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <div className="cta-content">
          <h2>Start Your Work<br />
            <span style={{ background: 'linear-gradient(135deg,var(--purple-bright),#e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Journey
            </span> Today
          </h2>
          <p>Sign up now and experience the power of AI-driven campus work management.</p>
          <button className="btn-purple" style={{ padding: '13px 28px', fontSize: 15 }} onClick={() => setShowReg(true)}>
            Get Started
          </button>
        </div>
        <Blob size={360} style={{ opacity: 0.9, animation: 'float 7s ease-in-out infinite' }} />
      </div>

      {/* FOOTER */}
      <footer>
        <div>
          <div className="nav-logo" style={{ marginBottom: 14 }}>
            <div className="nav-logo-icon">🎓</div> KLU WorkSpace
          </div>
          <p style={{ color: 'var(--grey)', fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>
            Your AI-powered student job & work management portal.
          </p>
        </div>
        {[
          { h: 'Product', links: ['Features', 'Pricing', 'Blog', 'Changelog'] },
          { h: 'Company', links: ['About Us', 'Careers', 'Press', 'Contact'] },
          { h: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms', 'Status'] },
        ].map((col, i) => (
          <div className="footer-col" key={i}>
            <h4>{col.h}</h4>
            {col.links.map(l => <a href="#" key={l}>{l}</a>)}
          </div>
        ))}
      </footer>
      <div className="footer-bottom">
        <span>© 2026 KLU WorkSpace. All rights reserved.</span>
        <span>Made with ❤️ for KLU Students</span>
      </div>

      {/* LOGIN MODAL */}
      {showLogin && (
        <Modal title="Welcome Back" onClose={() => setShowLogin(false)}>
          {lf.err && <div className="form-error">⚠️ {lf.err}</div>}
          <FInp label="Username" value={lf.un} onChange={e => setLF({ ...lf, un: e.target.value })} placeholder="your_username" />
          <FInp label="Password" type="password" value={lf.pw} onChange={e => setLF({ ...lf, pw: e.target.value })} placeholder="••••••••" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--grey)', cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: 'var(--purple)' }} /> Remember me
            </label>
            <span style={{ fontSize: 13, color: 'var(--purple-light)', cursor: 'pointer' }}>Forgot password?</span>
          </div>
          <button className="btn-purple" style={{ width: '100%', padding: 13, fontSize: 15, justifyContent: 'center', display: 'flex' }} onClick={doLogin}>
            Sign In →
          </button>
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: 'var(--grey)' }}>
            Don't have an account?{' '}
            <span style={{ color: 'var(--purple-light)', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => { setShowLogin(false); setShowReg(true) }}>Create Account</span>
          </p>
          <p style={{ textAlign: 'center', marginTop: 8, fontSize: 12, color: 'var(--grey2)' }}>
            Demo: <code style={{ color: 'var(--grey)' }}>admin / admin123</code>
          </p>
        </Modal>
      )}

      {/* REGISTER MODAL */}
      {showReg && (
        <Modal title="Create Account" onClose={() => setShowReg(false)}>
          {rf.err && <div className="form-error">⚠️ {rf.err}</div>}
          <FInp label="Full Name" value={rf.name} onChange={e => setRF({ ...rf, name: e.target.value })} placeholder="John Doe" />
          <FInp label="Username" value={rf.un} onChange={e => setRF({ ...rf, un: e.target.value })} placeholder="john_doe" />
          <FInp label="Email" type="email" value={rf.email} onChange={e => setRF({ ...rf, email: e.target.value })} placeholder="john@example.com" />
          <div className="form-2col">
            <FInp label="Password" type="password" value={rf.pw} onChange={e => setRF({ ...rf, pw: e.target.value })} placeholder="Min 6 chars" />
            <FInp label="Confirm" type="password" value={rf.pw2} onChange={e => setRF({ ...rf, pw2: e.target.value })} placeholder="Repeat" />
          </div>
          <FSel label="Role" value={rf.role} onChange={e => setRF({ ...rf, role: e.target.value })}>
            <option>Student</option><option>Faculty</option><option>Admin</option>
          </FSel>
          <p style={{ fontSize: 12, color: 'var(--grey2)', marginBottom: 18 }}>
            By registering you agree to our <span style={{ color: 'var(--purple-light)' }}>Terms of Service</span>.
          </p>
          <button className="btn-purple" style={{ width: '100%', padding: 13, fontSize: 15, justifyContent: 'center', display: 'flex' }} onClick={doReg}>
            Create Account
          </button>
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: 'var(--grey)' }}>
            Already have an account?{' '}
            <span style={{ color: 'var(--purple-light)', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => { setShowReg(false); setShowLogin(true) }}>Sign In</span>
          </p>
        </Modal>
      )}
    </>
  )
}