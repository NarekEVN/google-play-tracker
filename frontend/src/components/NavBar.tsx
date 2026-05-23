import { NavLink } from 'react-router-dom'

const NavBar = () => (
  <aside className="fixed left-0 top-0 h-screen w-[280px] bg-white border-r border-[#e5eeff] flex flex-col z-10">
    <div className="px-6 py-5 border-b border-[#e5eeff]">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        </div>
        <span className="text-[#0b1c30] font-semibold text-base">AppWatch</span>
      </div>
    </div>

    <nav className="flex-1 px-3 py-4 space-y-1">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? 'bg-indigo-50 text-indigo-600'
              : 'text-[#464555] hover:bg-[#f8f9ff] hover:text-[#0b1c30]'
          }`
        }
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
          />
        </svg>
        Dashboard
      </NavLink>
    </nav>

    <div className="px-6 py-4 border-t border-[#e5eeff]">
      <p className="text-xs text-[#777587]">Google Play Tracker</p>
    </div>
  </aside>
)

export default NavBar
