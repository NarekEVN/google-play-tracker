import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Logo = () => (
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
)

const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
  <NavLink
    to="/"
    end
    onClick={onNavigate}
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
)

const NavBar = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile top bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-[#e5eeff] flex items-center justify-between px-4 z-20">
        <Logo />
        <button
          onClick={() => setOpen((o) => !o)}
          className="p-2 rounded-lg text-[#464555] hover:bg-[#f8f9ff] transition-colors"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <>
          <div
            className="md:hidden fixed inset-0 top-14 z-10 bg-black/20"
            onClick={() => setOpen(false)}
          />
          <nav className="md:hidden fixed top-14 left-0 bottom-0 w-64 bg-white border-r border-[#e5eeff] z-10 p-3">
            <NavLinks onNavigate={() => setOpen(false)} />
          </nav>
        </>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[280px] bg-white border-r border-[#e5eeff] flex-col z-10">
        <div className="px-6 py-5 border-b border-[#e5eeff]">
          <Logo />
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavLinks />
        </nav>
        <div className="px-6 py-4 border-t border-[#e5eeff]">
          <p className="text-xs text-[#777587]">Google Play Tracker</p>
        </div>
      </aside>
    </>
  )
}

export default NavBar
