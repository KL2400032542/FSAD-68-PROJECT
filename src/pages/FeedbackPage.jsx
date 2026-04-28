import { useState } from 'react'
import Modal from '../components/Modal.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

export default function FeedbackPage({ fb, setFb }) {
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ from: '', to: '', job: '', rating: 5, note: '' })
  const upd = k => e => setForm({ ...form, [k]: e.target.value })
  const save = async () => {
    const payload = {
      from1: form.from,
      to1: form.to,
      job: form.job,
      rating: form.rating,
      note: form.note
    }
  
    const res = await fetch('http://localhost:8081/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
  
    const data = await res.json()
  
    if (res.ok) {
      setFb([...fb, data])
      setModal(false)
    }
  }
  const stars = n => [1, 2, 3, 4, 5].map(i => (
    <span key={i} style={{ fontSize: 16, filter: i <= n ? 'none' : 'grayscale(1) opacity(0.3)' }}>
      {i <= n ? '⭐' : '☆'}
    </span>
  ))

  return (
    <>
      <div className="app-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="app-page-icon">⭐</div>
          <div>
            <div className="app-page-title">Feedback</div>
            <div className="app-page-sub">Performance reviews and ratings</div>
          </div>
        </div>
        <button className="btn-purple" onClick={() => setModal(true)}>＋ Add Feedback</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 18 }}>
        {fb.map(f => (
          <div key={f.id} className="app-card" style={{ overflow: 'hidden' }}>
            <div style={{ height: 4, background: 'linear-gradient(90deg,var(--purple),#e879f9)' }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: 15, background: 'linear-gradient(135deg,var(--purple-bright),#e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{f.to}</div>
                  <div style={{ fontSize: 11, color: 'var(--grey2)' }}>reviewed by {f.from}</div>
                </div>
                <div style={{ display: 'flex' }}>{stars(parseInt(f.rating))}</div>
              </div>
              <div style={{ display: 'inline-block', padding: '3px 10px', marginBottom: 8, borderRadius: 6, background: 'rgba(255,255,255,0.04)', fontSize: 11, color: 'var(--grey2)' }}>📋 {f.job}</div>
              <p style={{ fontSize: 13, color: 'var(--grey)', lineHeight: 1.65, fontStyle: 'italic' }}>"{f.note}"</p>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="Add Feedback" onClose={() => setModal(false)}>
          <div className="form-group"><label className="form-label">From (Reviewer)</label><input className="form-input" value={form.from} onChange={upd('from')} placeholder="Reviewer name" /></div>
          <div className="form-group"><label className="form-label">To (Student)</label><input className="form-input" value={form.to} onChange={upd('to')} placeholder="Recipient name" /></div>
          <div className="form-group"><label className="form-label">Job / Context</label><input className="form-input" value={form.job} onChange={upd('job')} placeholder="Related job title" /></div>
          <div className="form-group">
            <label className="form-label">Rating (1–5)</label>
            <select className="form-input" value={form.rating} onChange={upd('rating')}>
              {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{'⭐'.repeat(n)} — {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][n]} ({n})</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label">Comments</label><textarea className="form-input" value={form.note} onChange={upd('note')} placeholder="Share detailed feedback..." /></div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-ghost" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-purple" onClick={save}>💾 Submit Feedback</button>
          </div>
        </Modal>
      )}
    </>
  )
}