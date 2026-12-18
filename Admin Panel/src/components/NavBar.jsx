import React, { useEffect, useState } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isFirebaseConfigured, initFirebase, getDbInstance } from '../services/firebase'
import { doc, getDoc } from 'firebase/firestore'

const NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: 'grid', end: true },
  { label: 'Profile', to: '/dashboard/profile', icon: 'user' },
  { label: 'Projects', to: '/dashboard/projects', icon: 'folder' },
  { label: 'Skills', to: '/dashboard/skills', icon: 'bolt' },
  { label: 'Experience', to: '/dashboard/experience', icon: 'briefcase' },
  { label: 'Education', to: '/dashboard/education', icon: 'cap' },
  { label: 'Theme', to: '/dashboard/theme', icon: 'palette' },
]

export default function NavBar() {
  const { user, logout, configured } = useAuth()
  const nav = useNavigate()
  const location = useLocation()
  const [photoURL, setPhotoURL] = useState(null)
  const [initials, setInitials] = useState('TA')
  const [name, setName] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => { setIsOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    let mounted = true
    async function loadProfile() {
      setPhotoURL(null)
      if (!user || !isFirebaseConfigured()) return
      try {
        initFirebase()
        const db = getDbInstance()
        const snap = await getDoc(doc(db, 'profile', user.uid))
        if (!mounted) return
        if (snap.exists()) {
          const data = snap.data()
          if (data?.photoURL) setPhotoURL(data.photoURL)
          const fn = (data?.firstName || '')
          const ln = (data?.lastName || '')
          setName(`${fn} ${ln}`.trim())
          const i = (fn ? fn[0] : '') + (ln ? ln[0] : '')
          setInitials((i || user.email?.[0] || 'TA').toUpperCase())
        } else {
          const i = (user.displayName || user.email || '').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase() || 'TA'
          setInitials(i)
        }
      } catch (err) {
        console.debug('NavBar: failed to load profile', err)
      }
    }
    loadProfile()
    return () => { mounted = false }
  }, [user])

  const handleLogout = async () => { await logout(); nav('/login') }

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-8">
        <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-fuchsia-500/30">
          <span className="text-sm font-black tracking-tight text-white">TA</span>
        </div>
        <div>
          <div className="text-[15px] font-semibold tracking-tight text-white">Thadsha Admin</div>
          <div className="text-[11px] font-medium text-zinc-500">Content Studio</div>
        </div>
      </div>

      <div className="px-5 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">Menu</div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${isActive
                ? 'bg-white/[0.07] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
                : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-gradient-to-b from-violet-400 to-cyan-400" />}
                <span className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${isActive ? 'bg-gradient-to-br from-violet-500/25 to-cyan-500/20 text-violet-200' : 'bg-white/[0.03] text-zinc-500 group-hover:text-zinc-200'}`}>
                  <Icon name={item.icon} />
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {!configured && (
        <div className="mx-3 mb-3 rounded-xl border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200">
          Firebase not configured
        </div>
      )}

      {/* User card */}
      <div className="m-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3">
        {user ? (
          <div className="flex items-center gap-3">
            <Link to="/dashboard/profile" className="shrink-0">
              {photoURL ? (
                <img src={photoURL} alt="Profile" className="h-10 w-10 rounded-full object-cover ring-2 ring-violet-500/40" />
              ) : (
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white">{initials}</div>
              )}
            </Link>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">{name || 'Admin'}</div>
              <div className="truncate text-[11px] text-zinc-500">{user.email}</div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign out"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
            >
              <Icon name="logout" />
            </button>
          </div>
        ) : (
          <Link to="/login" className="block rounded-lg bg-white px-4 py-2 text-center text-sm font-semibold text-zinc-900">Sign in</Link>
        )}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/[0.06] bg-zinc-950/70 backdrop-blur-2xl lg:block">
        {sidebar}
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/[0.06] bg-zinc-950/80 px-4 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400">
            <span className="text-xs font-black text-white">TA</span>
          </div>
          <span className="text-sm font-semibold text-white">Thadsha Admin</span>
        </div>
        <button
          aria-label="Open menu"
          onClick={() => setIsOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-zinc-300"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" /></svg>
        </button>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${isOpen ? '' : 'pointer-events-none'}`}>
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside className={`absolute inset-y-0 left-0 w-72 border-r border-white/[0.06] bg-zinc-950 transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <button
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
            className="absolute right-3 top-6 grid h-9 w-9 place-items-center rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          {sidebar}
        </aside>
      </div>
    </>
  )
}

export function Icon({ name, className = 'h-[18px] w-[18px]' }) {
  const paths = {
    grid: 'M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z',
    user: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    folder: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z',
    bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
    briefcase: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    cap: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422A12.083 12.083 0 0118 17.5c-2.03 1.25-4 2-6 2s-3.97-.75-6-2a12.083 12.083 0 01-.16-6.922L12 14z',
    palette: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
    cube: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    plus: 'M12 4v16m8-8H4',
    logout: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1',
    arrow: 'M7 17L17 7M17 7H8m9 0v9',
    pin: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
    mail: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d={paths[name]} />
    </svg>
  )
}
