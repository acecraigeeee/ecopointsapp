import { NavLink, Outlet } from 'react-router-dom'
import {
  Award,
  BarChart3,
  Bell,
  Home,
  Moon,
  QrCode,
  Search,
  Sun,
  Truck,
  Trophy,
  UserRound,
} from 'lucide-react'
import ecopointsLogo from '../assets/Ecopoints.png'

const navItems = [
  { label: 'Home',    path: '/',            icon: Home     },
  { label: 'Stats',   path: '/dashboard',   icon: BarChart3 },
  { label: 'Scan',    path: '/scanner',     icon: QrCode,  featured: true },
  { label: 'Pickup',  path: '/pickup',      icon: Truck    },
  { label: 'Rewards', path: '/rewards',     icon: Award    },
  { label: 'Rank',    path: '/leaderboard', icon: Trophy   },
  { label: 'Profile', path: '/profile',     icon: UserRound },
]

function AppShell({ isDark, onToggleTheme }) {
  return (
    <div className="app-root">
      <header className="topbar">
        <div className="topbar-location">
          <img src={ecopointsLogo} alt="EcoPoints" className="topbar-logo" />
          <span>
            <strong>EcoPoints</strong>
            <small>Metro Manila</small>
          </span>
        </div>

        <div className="topbar-actions">
          <button className="icon-button tint-blue" type="button" aria-label="Search">
            <Search size={17} />
          </button>
          <button className="icon-button tint-gold notification-button" type="button" aria-label="Notifications">
            <Bell size={17} />
          </button>
          <button className="icon-button tint-green" type="button" onClick={onToggleTheme} aria-label="Toggle theme">
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      <div className="screen-scroll">
        <Outlet />
      </div>

      <nav className="bottom-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={item.featured ? 'featured-nav' : ''}
          >
            <item.icon size={item.featured ? 21 : 19} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default AppShell
