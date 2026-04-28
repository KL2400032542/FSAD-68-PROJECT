import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import Badge from '../components/Badge.jsx'
import { COMPANIES } from '../App.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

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
const FTA = ({ label, ...p }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <textarea className="form-input" {...p} />
  </div>
)

export default function JobsPage({ jobs, setJobs, user }) {
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({ title: '', co: '', pay: '', hrs: '', elig: '', desc: '', status: 'Open' })
  const [search, setSearch] = useState('')

  const upd = k => e => setForm({ ...form, [k]: e.target.value })

  const list = jobs.filter(j => {
    const co = COMPANIES.find(c => c.id === j.co)
    const q = search.toLowerCase()
    return !q || j.title.toLowerCase().includes(q) || (co && co.n.toLowerCase().includes(q))
  })

  const openAdd = () => { setForm({ title: '', co: '', pay: '', hrs: '', elig: '', desc: '', status: 'Open' }); setModal('add') }
  const openEdit = j => { setForm({ ...j }); setModal(j.id) }
  const save = async () => {
    if (!form.title) return
  
    const payload = {
      title: form.title,
      co: form.co,
      pay: form.pay,
      hrs: form.hrs,
      elig: form.elig,
      desc1: form.desc,
      status: form.status
    }
  
    const res = await fetch('http://localhost:8081/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
  
    const data = await res.json()
  
    if (res.ok) {
      setJobs([...jobs, data])
      setModal(null)
    }
  }
  const del = id => setJobs(jobs.filter(j => j.id !== id))

  const avgPay = jobs.length
    ? Math.round(jobs.reduce((s, j) => s + Number(j.pay), 0) / jobs.length)
    : 0

  return (
    <>
      {/* Top bar */}
      <div className="jobs-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="app-page-icon">💼</div>
          <div>
            <div className="app-page-title">Job Listings</div>
            <div className="app-page-sub">{jobs.length} positions across {COMPANIES.length} companies</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="jobs-search-wrap">
            <span className="jobs-search-icon">🔍</span>
            <input
              className="jobs-search-input"
              placeholder="Search jobs or companies…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {user.role !== 'Student' && (
            <button className="btn-purple" onClick={openAdd}>＋ Add Job</button>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="stat-grid" style={{ marginBottom: 28 }}>
        {[
          { icon: '💼', label: 'Total Positions', val: jobs.length },
          { icon: '✅', label: 'Open', val: jobs.filter(j => j.status === 'Open').length },
          { icon: '🏢', label: 'Companies', val: COMPANIES.length },
          { icon: '💰', label: 'Avg Pay ₹/hr', val: avgPay },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Job grid */}
      <div className="job-grid">
        {list.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--grey)', padding: '3rem 0' }}>
            No jobs match your search.
          </div>
        )}
        {list.map(j => {
          const co = COMPANIES.find(c => c.id === j.co) || { n: 'KLU', e: '🏫', bg: '#1e1b4b' }
          return (
            <div className="job-card" key={j.id}>
              <div className="job-card-stripe" />
              <div className="job-card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <div className="job-co-logo" style={{ background: co.bg }}>{co.e}</div>
                    <div>
                      <div className="job-title">{j.title}</div>
                      <div className="job-co-name">{co.n}</div>
                    </div>
                  </div>
                  <Badge text={j.status} />
                </div>
                <div className="job-pay">
                  ₹{j.pay}/hr{' '}
                  <span style={{ fontSize: 12, color: 'var(--grey)', fontWeight: 400, WebkitTextFillColor: 'var(--grey)' }}>
                    ⏰ {j.hrs}h/wk &nbsp;🎯 {j.elig}
                  </span>
                </div>
                <p className="job-desc">{j.desc}</p>
                {user.role !== 'Student' && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn-sm btn-sm-blue" onClick={() => openEdit(j)}>✏️ Edit</button>
                    <button className="btn-sm btn-sm-red" onClick={() => del(j.id)}>🗑️ Delete</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Modal */}
      {modal && (
        <Modal title={modal === 'add' ? 'Add Job' : 'Edit Job'} onClose={() => setModal(null)}>
          <FInp label="Job Title" value={form.title} onChange={upd('title')} placeholder="e.g. Lab Assistant" />
          <FSel label="Company" value={form.co} onChange={upd('co')}>
            <option value="">— Select —</option>
            {COMPANIES.map(c => <option key={c.id} value={c.id}>{c.e} {c.n}</option>)}
          </FSel>
          <div className="form-2col">
            <FInp label="Pay ₹/hr" value={form.pay} onChange={upd('pay')} placeholder="150" />
            <FInp label="Hrs/Week" value={form.hrs} onChange={upd('hrs')} placeholder="20" />
          </div>
          <FInp label="Eligibility" value={form.elig} onChange={upd('elig')} placeholder="B.Tech 2nd year+" />
          <FTA label="Description" value={form.desc} onChange={upd('desc')} placeholder="Describe the role..." />
          <FSel label="Status" value={form.status} onChange={upd('status')}>
            <option>Open</option><option>Closed</option>
          </FSel>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-purple" onClick={save}>💾 Save Job</button>
          </div>
        </Modal>
      )}
    </>
  )
}