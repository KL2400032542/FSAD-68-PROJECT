import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import Badge from '../components/Badge.jsx'
import StatCard from '../components/StatCard.jsx'

const uid = () => Math.random().toString(36).slice(2, 9)

export default function UsersPage({ users, setUsers }) {
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState({ name: '', un: '', email: '', pw: '', role: 'Student' })
  const upd = k => e => setForm({ ...form, [k]: e.target.value })
  const openAdd = () => { setForm({ name: '', un: '', email: '', pw: '', role: 'Student' }); setModal('add') }
  const openEdit = u => { setForm({ ...u, pw: '' }); setModal(u.id) }
  const save = () => {
    if (modal === 'add') setUsers([...users, { id: uid(), ...form }])
    else setUsers(users.map(u => u.id === modal ? { ...u, ...form, pw: form.pw || u.pw } : u))
    setModal(null)
  }

  return (
    <>
      <div className="app-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="app-page-icon">👥</div>
          <div>
            <div className="app-page-title">User Management</div>
            <div className="app-page-sub">Manage portal users and roles</div>
          </div>
        </div>
        <button className="btn-purple" onClick={openAdd}>＋ Add User</button>
      </div>

      <div className="stat-grid">
        <StatCard icon="👑" val={users.filter(u => u.role === 'Admin').length} label="Admins" />
        <StatCard icon="🎓" val={users.filter(u => u.role === 'Faculty').length} label="Faculty" />
        <StatCard icon="📚" val={users.filter(u => u.role === 'Student').length} label="Students" />
        <StatCard icon="👥" val={users.length} label="Total" />
      </div>

      <div className="app-card">
        <div className="app-card-header"><div className="app-card-title">All Users ({users.length})</div></div>
        <div style={{ overflowX: 'auto' }}>
          <table className="app-table">
            <thead>
              <tr>{['', 'Name', 'Username', 'Email', 'Role', 'Actions'].map(h => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="td-av-circle">{u.name[0]}</div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: 'var(--grey)', fontSize: 13 }}>@{u.un}</td>
                  <td style={{ color: 'var(--grey2)', fontSize: 13 }}>{u.email}</td>
                  <td><Badge text={u.role} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <button className="btn-sm btn-sm-blue" onClick={() => openEdit(u)}>✏️ Edit</button>
                      <button className="btn-sm btn-sm-red" onClick={() => setUsers(users.filter(x => x.id !== u.id))}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal title={modal === 'add' ? 'Add User' : 'Edit User'} onClose={() => setModal(null)}>
          <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={upd('name')} placeholder="Jane Doe" /></div>
          <div className="form-group"><label className="form-label">Username</label><input className="form-input" value={form.un} onChange={upd('un')} placeholder="jane_doe" /></div>
          <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-input" value={form.email} onChange={upd('email')} placeholder="jane@klu.ac.in" /></div>
          <div className="form-group"><label className="form-label">Password</label><input type="password" className="form-input" value={form.pw} onChange={upd('pw')} placeholder={modal === 'add' ? 'Min 6 chars' : 'Leave blank to keep'} /></div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-input" value={form.role} onChange={upd('role')}>
              <option>Student</option><option>Faculty</option><option>Admin</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn-purple" onClick={save}>💾 Save User</button>
          </div>
        </Modal>
      )}
    </>
  )
}