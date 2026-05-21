import { NavLink } from 'react-router-dom'
import './Sidebar.css'
import franchises from '../../data/franchises.json'

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
        <span className="sidebar-home-icon">⊞</span>
        <span className="sidebar-name">Home</span>
      </NavLink>

      {franchises.map(franchise => (
        <NavLink
          key={franchise.id}
          to={`/franchise/${franchise.id}`}
          className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
        >
          <img src={franchise.logo} alt={franchise.name} className="sidebar-logo" />
          <span className="sidebar-name">{franchise.name}</span>
        </NavLink>
      ))}
    </aside>
  )
}

export default Sidebar