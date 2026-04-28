import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import JobsPage from './JobsPage.jsx'
import UsersPage from './UsersPage.jsx'
import WorkHoursPage from './WorkHoursPage.jsx'
import FeedbackPage from './FeedbackPage.jsx'
import ApplicationsPage from './ApplicationsPage.jsx'
import ProfilePage from './ProfilePage.jsx'
import { INIT_JOBS, INIT_APPS, INIT_WH, INIT_FB } from '../App.jsx'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function RightPanel() {
  const today = new Date()
  const [cur, setCur] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review lab report submissions', done: false },
    { id: 2, text: 'Approve Jane Doe work hours', done: false },
    { id: 3, text: 'Post new internship openings', done: true },
  ])
  const [input, setInput] = useState('')

  const firstDay = new Date(cur.y, cur.m, 1).getDay()
  const daysInMonth = new Date(cur.y, cur.m + 1, 0).getDate()
  const cells = Array(firstDay).fill(null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  )
  const isToday = d => d === today.getDate() && cur.m === today.getMonth() && cur.y === today.getFullYear()
  const prevMonth = () => setCur(c => c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 })
  const nextMonth = () => setCur(c => c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 })

  const addTask = () => {
    const t = input.trim()
    if (!t) return
    setTasks([...tasks, { id: Date.now(), text: t, done: false }])
    setInput('')
  }
  const toggleTask = id => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const deleteTask = id => setTasks(tasks.filter(t => t.id !== id))

  return (
    <div className="right-panel">
      {/* Calendar */}
      <div className="rp-card">
        <div className="rp-cal-header">
          <button className="rp-arrow" onClick={prevMonth}>‹</button>
          <span className="rp-month-label">{MONTHS[cur.m]} {cur.y}</span>
          <button className="rp-arrow" onClick={nextMonth}>›</button>
        </div>
        <div className="rp-cal-grid">
          {DAYS.map(d => <div className="rp-cal-day-name" key={d}>{d}</div>)}
          {cells.map((d, i) => (
            <div key={i} className={`rp-cal-cell ${d && isToday(d) ? 'today' : ''} ${!d ? 'empty' : ''}`}>
              {d}
            </div>
          ))}
        </div>
      </div>

      {/* Tasks */}
      <div className="rp-card" style={{ flex: 1 }}>
        <div className="rp-tasks-header">
          <span className="rp-section-title">📝 Tasks</span>
          <span className="rp-task-count">{tasks.filter(t => !t.done).length} pending</span>
        </div>
        <div className="rp-task-input-row">
          <input
            className="rp-task-input"
            placeholder="Add a task…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <button className="rp-task-add-btn" onClick={addTask}>+</button>
        </div>
        <div className="rp-task-list">
          {tasks.map(t => (
            <div key={t.id} className={`rp-task-item ${t.done ? 'done' : ''}`}>
              <div className="rp-task-check" onClick={() => toggleTask(t.id)}>
                {t.done ? '✓' : ''}
              </div>
              <span className="rp-task-text">{t.text}</span>
              <button className="rp-task-del" onClick={() => deleteTask(t.id)}>×</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Top Header Bar ── */
function TopBar({ user, sidebarOpen, onToggleSidebar, onNav }) {
  return (
    <header className="top-bar">
      <div className="top-bar__left">
        <button className="top-bar__hamburger" onClick={onToggleSidebar} title="Toggle menu">
          ☰
        </button>
        <div className="top-bar__brand">
          <span className="top-bar__logo-icon">🎓</span>
          <span className="top-bar__logo-text">KLU WorkSpace</span>
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <button
        className="top-bar__profile"
        onClick={() => onNav('profile')}
        title="Go to Profile"
      >
        <div className="top-bar__avatar">{user.name[0]}</div>
        <div className="top-bar__info">
          <span className="top-bar__name">{user.un}</span>
          <span className="top-bar__role">{user.role}</span>
        </div>
      </button>
    </header>
  )
}

export default function Dashboard({ user, allUsers, setAllUsers, onLogout }) {
  const [page, setPage] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    return hash || 'jobs'
  })

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash) setPage(hash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigateTo = (newPage) => {
    window.location.hash = newPage
    setPage(newPage)
  }

  const [jobs, setJobs] = useState(INIT_JOBS)
  const [apps, setApps] = useState(INIT_APPS)
  const [wh, setWh] = useState(INIT_WH)
  const [fb, setFb] = useState(INIT_FB)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-shell" style={{ flexDirection: 'column' }}>
      <TopBar
        user={user}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onNav={navigateTo}
      />

      <div style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
        <Sidebar
          page={page}
          onNav={navigateTo}
          sidebarOpen={sidebarOpen}
          user={user}
          onLogout={onLogout}
          onMouseLeave={() => setSidebarOpen(false)}
        />

        <div className="app-main">
          <div className="app-main__content">
            {page === 'jobs' && <JobsPage jobs={jobs} setJobs={setJobs} user={user} />}
            {page === 'applications' && <ApplicationsPage apps={apps} setApps={setApps} user={user} />}
            {page === 'workhours' && <WorkHoursPage wh={wh} setWh={setWh} />}
            {page === 'feedback' && <FeedbackPage fb={fb} setFb={setFb} />}
            {page === 'users' && user.role === 'Admin' &&
              <UsersPage users={allUsers} setUsers={setAllUsers} />}
            {page === 'profile' &&
              <ProfilePage user={user} allUsers={allUsers} setAllUsers={setAllUsers} onLogout={onLogout} onNav={navigateTo} />}
          </div>
        </div>

        <RightPanel />
      </div>
    </div>
  )
}