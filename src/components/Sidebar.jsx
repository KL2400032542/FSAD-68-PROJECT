export const NAV = [
  { id: 'jobs', label: 'Jobs', icon: '💼' },
  { id: 'applications', label: 'Applications', icon: '📋' },
  { id: 'workhours', label: 'Work Hours', icon: '⏱️' },
  { id: 'feedback', label: 'Feedback', icon: '⭐' },
  { id: 'users', label: 'Users', icon: '👥' },
]

export default function Sidebar({ sidebarOpen, page, onNav, user, onLogout, onMouseLeave }) {
  return (
    <aside
      className={`sidebar ${sidebarOpen ? '' : 'sidebar--collapsed'}`}
      onMouseLeave={onMouseLeave}
    >
      <nav className="sidebar__nav">
        <div className="sidebar__section-label">MENU</div>
        {NAV.filter(n => n.id !== 'users' || user.role === 'Admin').map(n => (
          <button
            key={n.id}
            className={`sidebar__item ${page === n.id ? 'sidebar__item--active' : ''}`}
            onClick={() => onNav(n.id)}
          >
            <span className="sidebar__item-label">{n.label}</span>
            {page === n.id && <span className="sidebar__item-dot" />}
          </button>
        ))}
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Bottom — only logout */}
      <div className="sidebar__bottom">
        <button
          className="sidebar__logout"
          onClick={onLogout}
        >
          <span className="sidebar__item-label">Logout</span>
        </button>
      </div>
    </aside>
  )
}