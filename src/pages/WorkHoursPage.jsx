
import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import StatCard from '../components/StatCard.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

export default function WorkHoursPage({ wh, setWh }) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ student: '', job: '', date: '', hours: '', start: '', end: '', rem: '' })
  const upd = k => e => setForm({ ...form, [k]: e.target.value })
  const save = () => { setWh([...wh, { id: uid(), ...form }]); setModal(false) }
  const tot = wh.reduce((s, w) => s + (parseFloat(w.hours) || 0), 0)

  return (
    <>
      <div className="app-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="app-page-icon">⏱️</div>
          <div>
            <div className="app-page-title">Work Hours</div>
            <div className="app-page-sub">Log and track student working hours</div>
          </div>
        </div>
        <button className="btn-purple" onClick={() => setModal(true)}>＋ Log Hours</button>
      </div>

      <div className="stat-grid">
        <StatCard icon="📝" val={wh.length} label="Total Logs" />
        <StatCard icon="⏰" val={`${tot.toFixed(1)}h`} label="Total Hours" />
        <StatCard icon="📊" val={wh.length ? `${(tot / wh.length).toFixed(1)}h` : '0h'} label="Avg per Log" />
        <StatCard icon="💰" val={`₹${(tot * 160).toLocaleString('en-IN')}`} label="Est. Earnings" />
      </div>

      <div className="app-card">
        <div className="app-card-header"><div className="app-card-title">⏱️ Work Logs</div></div>
        <div style={{ overflowX: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>{['Student', 'Job', 'Date', 'Hours', 'Shift', 'Remarks'].map(h => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {wh.map(w => (
                <tr key={w.id}>
                  <td style={{ fontWeight: 600 }}>{w.student}</td>
                  <td style={{ color: 'var(--grey)', fontSize: 13 }}>{w.job}</td>
                  <td style={{ color: 'var(--grey2)', fontSize: 13 }}>{w.date}</td>
                  <td><span style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 16, color: '#34d399' }}>{w.hours}h</span></td>
                  <td style={{ color: 'var(--grey2)', fontSize: 12 }}>{w.start && `${w.start} – ${w.end}`}</td>
                  <td style={{ color: 'var(--grey)', fontSize: 13, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{w.rem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal title="Log Work Hours" onClose={() => setModal(false)}>
          <div className="form-group"><label className="form-label">Student Name</label><input className="form-input" value={form.student} onChange={upd('student')} placeholder="Student name" /></div>
          <div className="form-group"><label className="form-label">Job Title</label><input className="form-input" value={form.job} onChange={upd('job')} placeholder="e.g. Lab Assistant" /></div>
          <div className="form-2col">
            <div className="form-group"><label className="form-label">Date</label><input type="date" className="form-input" value={form.date} onChange={upd('date')} /></div>
            <div className="form-group"><label className="form-label">Hours Worked</label><input className="form-input" value={form.hours} onChange={upd('hours')} placeholder="e.g. 4" /></div>
          </div>
          <div className="form-2col">
            <div className="form-group"><label className="form-label">Start Time</label><input type="time" className="form-input" value={form.start} onChange={upd('start')} /></div>
            <div className="form-group"><label className="form-label">End Time</label><input type="time" className="form-input" value={form.end} onChange={upd('end')} /></div>
          </div>
          <div className="form-group"><label className="form-label">Remarks</label><textarea className="form-input" value={form.rem} onChange={upd('rem')} placeholder="Notes..." /></div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-purple" onClick={save}>⏱️ Log Hours</button>
          </div>
        </Modal>
      )}
    </>
  )
}