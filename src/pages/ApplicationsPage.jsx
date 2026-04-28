import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import Badge from '../components/Badge.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

export default function ApplicationsPage({ apps, setApps, user }) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ student: '', job: '', date: '', status: 'Pending', note: '' })
  const upd = k => e => setForm({ ...form, [k]: e.target.value })
  const save = () => { setApps([...apps, { id: uid(), ...form }]); setModal(false) }

  return (
    <>
      <div className="app-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="app-page-icon">📋</div>
          <div>
            <div className="app-page-title">Applications</div>
            <div className="app-page-sub">Track and manage job applications</div>
          </div>
        </div>
        <button className="btn-purple" onClick={() => setModal(true)}>＋ New Application</button>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {['Pending', 'Interview', 'Approved', 'Rejected'].map(s => (
          <span key={s} style={{ fontSize: 12, color: 'var(--grey)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Badge text={s} /> {apps.filter(a => a.status === s).length}
          </span>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {apps.map(a => (
          <div key={a.id} className="app-card" style={{ padding: '18px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📋</div>
                <div>
                  <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{a.student}</div>
                  <div style={{ fontSize: 13, color: 'var(--purple-light)', fontWeight: 500 }}>{a.job}</div>
                  <div style={{ fontSize: 11, color: 'var(--grey2)', marginTop: 1 }}>📅 {a.date}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Badge text={a.status} />
                {user.role !== 'Student' && (
                  <select
                    value={a.status}
                    onChange={e => setApps(apps.map(x => x.id === a.id ? { ...x, status: e.target.value } : x))}
                    className="form-input"
                    style={{ width: 'auto', padding: '6px 10px', fontSize: 12 }}>
                    {['Pending', 'Interview', 'Approved', 'Rejected'].map(s => <option key={s}>{s}</option>)}
                  </select>
                )}
              </div>
            </div>
            {a.note && (
              <div style={{ marginTop: 11, padding: '9px 13px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, fontSize: 13, color: 'var(--grey)', fontStyle: 'italic' }}>
                "{a.note}"
              </div>
            )}
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="New Application" onClose={() => setModal(false)}>
          <div className="form-group"><label className="form-label">Student Name</label><input className="form-input" value={form.student} onChange={upd('student')} placeholder="Student name" /></div>
          <div className="form-group"><label className="form-label">Job Title</label><input className="form-input" value={form.job} onChange={upd('job')} placeholder="e.g. Lab Assistant" /></div>
          <div className="form-group"><label className="form-label">Applied Date</label><input type="date" className="form-input" value={form.date} onChange={upd('date')} /></div>
          <div className="form-group"><label className="form-label">Status</label>
            <select className="form-input" value={form.status} onChange={upd('status')}>
              {['Pending', 'Interview', 'Approved', 'Rejected'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Cover Note</label><textarea className="form-input" value={form.note} onChange={upd('note')} placeholder="Brief note..." /></div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-purple" onClick={save}>💾 Submit</button>
          </div>
        </Modal>
      )}
    </>
  )
}