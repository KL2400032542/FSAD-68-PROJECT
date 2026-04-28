import { useState } from 'react'

export default function ProfilePage({ user, allUsers, setAllUsers, onLogout, onNav }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    pw: user.pw,
  })
  const [saved, setSaved] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const handleSave = () => {
    // Update user in allUsers list
    const updated = allUsers.map(u =>
      u.id === user.id ? { ...u, name: form.name, email: form.email, pw: form.pw } : u
    )
    setAllUsers(updated)
    // Also patch the live user object
    user.name = form.name
    user.email = form.email
    user.pw = form.pw
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleCancel = () => {
    setForm({ name: user.name, email: user.email, pw: user.pw })
    setEditing(false)
  }

  return (
    <div className="profile-page">
      <div className="app-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="app-page-icon">👤</div>
          <div>
            <div className="app-page-title">Profile Settings</div>
            <div className="app-page-sub">Manage your account details</div>
          </div>
        </div>

        <button
          className="btn-ghost"
          onClick={() => onNav?.('jobs')}
          style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          ← Back to Dashboard
        </button>
      </div>

      {saved && (
        <div className="profile-toast">
          <span>✅</span> Profile updated successfully!
        </div>
      )}

      <div className="profile-card">
        {/* Top gradient stripe */}
        <div className="profile-card-stripe" />

        <div className="profile-card-body">
          {/* Avatar */}
          <div className="profile-avatar-lg">
            {user.name[0]}
          </div>

          {!editing ? (
            /* ── View Mode ── */
            <div className="profile-info">
              <div className="profile-field">
                <div className="profile-field-label">Full Name</div>
                <div className="profile-field-value">{user.name}</div>
              </div>
              <div className="profile-field">
                <div className="profile-field-label">Role / Designation</div>
                <div className="profile-field-value">
                  <span className={`badge ${user.role === 'Admin' ? 'badge-purple' : user.role === 'Faculty' ? 'badge-blue' : 'badge-green'}`}>
                    {user.role}
                  </span>
                </div>
              </div>
              <div className="profile-field">
                <div className="profile-field-label">Email</div>
                <div className="profile-field-value">{user.email}</div>
              </div>
              <div className="profile-field">
                <div className="profile-field-label">Password</div>
                <div className="profile-field-value" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: showPw ? 'inherit' : 'monospace', letterSpacing: showPw ? 'normal' : '2px' }}>
                    {showPw ? user.pw : '••••••••'}
                  </span>
                  <button
                    onClick={() => setShowPw(!showPw)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', color: 'var(--grey2)' }}
                    title={showPw ? 'Hide Password' : 'Show Password'}
                  >
                    {showPw ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="profile-actions">
                <button className="btn-purple" onClick={() => setEditing(true)}>
                  ✏️ Edit Profile
                </button>
                <button className="btn-logout" onClick={onLogout}>
                  🚪 Sign Out
                </button>
              </div>
            </div>
          ) : (
            /* ── Edit Mode ── */
            <div className="profile-info">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={form.name}
                  onChange={e => handleChange('name', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Role / Designation</label>
                <input className="form-input" value={user.role} disabled
                  style={{ opacity: 0.5, cursor: 'not-allowed' }} />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={form.email}
                  onChange={e => handleChange('email', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input className="form-input" type={showPw ? 'text' : 'password'} value={form.pw}
                    onChange={e => handleChange('pw', e.target.value)}
                    style={{ width: '100%', paddingRight: '40px' }} />
                  <button
                    onClick={() => setShowPw(!showPw)}
                    style={{ position: 'absolute', right: '12px', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', color: 'var(--grey2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    title={showPw ? 'Hide Password' : 'Show Password'}
                  >
                    {showPw ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="profile-actions">
                <button className="btn-purple" onClick={handleSave}>
                  💾 Save Changes
                </button>
                <button className="btn-ghost" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
