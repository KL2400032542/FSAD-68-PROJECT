import { useState } from 'react'
import LandingPage from './pages/LandingPage.jsx'
import Dashboard from './pages/Dashboard.jsx'

export const COMPANIES = [
  { id: 'C1', n: 'TechNova Solutions', s: 'IT Services', e: '🚀', bg: '#1e1b4b' },
  { id: 'C2', n: 'KLU Research Lab', s: 'Research', e: '🔬', bg: '#2e1065' },
  { id: 'C3', n: 'GreenLeaf Analytics', s: 'Data Science', e: '📊', bg: '#052e16' },
  { id: 'C4', n: 'Sunrise Edu Corp', s: 'Education', e: '🎓', bg: '#431407' },
  { id: 'C5', n: 'HealthSync India', s: 'Healthcare', e: '🏥', bg: '#450a0a' },
  { id: 'C6', n: 'BuildRight Infra', s: 'Civil/Infra', e: '🏗️', bg: '#1c1917' },
  { id: 'C7', n: 'Quantum Finance', s: 'Finance', e: '💹', bg: '#082f49' },
  { id: 'C8', n: 'CloudPeak Systems', s: 'Cloud/DevOps', e: '☁️', bg: '#1e1b4b' },
  { id: 'C9', n: 'EduBridge NGO', s: 'NGO/Social', e: '🤝', bg: '#022c22' },
  { id: 'C10', n: 'AutoMotive KLU', s: 'Mechanical', e: '⚙️', bg: '#1c1917' },
  { id: 'C11', n: 'MediaHub Studio', s: 'Media/Design', e: '🎨', bg: '#4a044e' },
  { id: 'C12', n: 'LinguaLearn', s: 'Languages', e: '🌐', bg: '#083344' },
  { id: 'C13', n: 'SecureNet Labs', s: 'CyberSecurity', e: '🔐', bg: '#1a2e05' },
  { id: 'C14', n: 'SmartHome Tech', s: 'IoT/Embedded', e: '🏠', bg: '#422006' },
  { id: 'C15', n: 'BioChem Ventures', s: 'Biotech', e: '🧬', bg: '#450a0a' },
]
export const INIT_JOBS = []
export const INIT_APPS = []
export const INIT_WH = []
export const INIT_FB = []

export default function App() {
  const [user, setUser] = useState(null)
  const [allUsers, setAllUsers] = useState([])
  const [jobs, setJobs] = useState([])
  const [apps, setApps] = useState([])
  const [wh, setWh] = useState([])
  const [fb, setFb] = useState([])

  const handleLogin = (u, users) => { setUser(u); if (users) setAllUsers(users) }
  const handleLogout = () => setUser(null)

  if (user) return (
    <Dashboard
      user={user}
      allUsers={allUsers}
      setAllUsers={setAllUsers}
      jobs={jobs}
      setJobs={setJobs}
      apps={apps}
      setApps={setApps}
      wh={wh}
      setWh={setWh}
      fb={fb}
      setFb={setFb}
      onLogout={handleLogout}
    />
  )
  return (
    <LandingPage
      onLogin={handleLogin}
      allUsers={allUsers}
      setAllUsers={setAllUsers}
    />
  )
}