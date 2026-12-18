import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isFirebaseConfigured, getDbInstance } from '../services/firebase'
import { collection, getDocs, doc, getDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { Icon } from './NavBar'

const PROFILE_FIELDS = ['firstName', 'lastName', 'position', 'about', 'email', 'mobile', 'address', 'photoURL', 'resumeURL', 'heroIntro']

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardOverview() {
  const { user } = useAuth()
  const [counts, setCounts] = useState({ projects: 0, skills: 0, technologies: 0, experience: 0, education: 0 })
  const [profile, setProfile] = useState(null)
  const [recentProjects, setRecentProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (!isFirebaseConfigured()) {
        setLoading(false)
        return
      }
      try {
        const db = getDbInstance()
        const pid = user?.uid || 'main'
        const size = name => getDocs(collection(db, name)).then(s => s.size).catch(() => 0)

        const [projSnap, skills, technologies, experience, education, profileSnap] = await Promise.all([
          getDocs(collection(db, 'projects')),
          size('skills'),
          size('technologies'),
          size('experience'),
          size('education'),
          getDoc(doc(db, 'profile', pid)),
        ])
        const projDocs = projSnap.docs.map(d => ({ id: d.id, ...d.data() }))

        let profileData = profileSnap.exists() ? profileSnap.data() : null
        if (!profileData && pid !== 'main') {
          const fallbackSnap = await getDoc(doc(db, 'profile', 'main'))
          if (fallbackSnap.exists()) profileData = fallbackSnap.data()
        }

        if (!mounted) return
        setCounts({ projects: projDocs.length, skills, technologies, experience, education })
        setProfile(profileData)

        const ts = p => p.createdAt ? (p.createdAt.seconds ? p.createdAt.seconds * 1000 : p.createdAt) : (isNaN(p.id) ? 0 : Number(p.id))
        setRecentProjects([...projDocs].sort((a, b) => ts(b) - ts(a)).slice(0, 5))
      } catch (err) {
        console.error('Failed to load dashboard data', err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [user])

  const filled = profile ? PROFILE_FIELDS.filter(f => profile[f]).length : 0
  const completeness = Math.round((filled / PROFILE_FIELDS.length) * 100)
  const firstName = profile?.firstName || 'there'
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Live · {today}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {greeting()}, <span className="text-gradient">{firstName}</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">Here's what's happening with your portfolio today.</p>
        </div>
        <Link
          to="/dashboard/projects"
          className="group inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-lg shadow-white/10 transition hover:-translate-y-0.5 hover:shadow-white/20 sm:self-auto"
        >
          <Icon name="plus" className="h-4 w-4" />
          New project
        </Link>
      </header>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Profile hero tile */}
        <div className="bento relative overflow-hidden sm:col-span-2 xl:row-span-2">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-violet-600/40 via-fuchsia-500/20 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {profile?.photoURL ? (
                  <img src={profile.photoURL} alt="" className="h-16 w-16 rounded-2xl object-cover ring-1 ring-white/10" />
                ) : (
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 text-xl font-bold text-white">
                    {(profile?.firstName?.[0] || 'T').toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="text-xl font-semibold tracking-tight text-white">
                    {loading ? <span className="skeleton inline-block h-6 w-40" /> : profile ? `${profile.firstName || ''} ${profile.lastName || ''}` : 'No profile yet'}
                  </div>
                  <div className="mt-1 text-sm text-violet-300">{profile?.position || 'Add your role'}</div>
                </div>
              </div>
              <ProgressRing value={loading ? 0 : completeness} />
            </div>

            <div className="mt-6 grid gap-2 text-sm text-zinc-400 sm:grid-cols-2">
              <Meta icon="pin" text={profile?.address || 'Location not set'} />
              <Meta icon="mail" text={profile?.email || 'Email not set'} />
              <Meta icon="phone" text={profile?.mobile || 'Phone not set'} />
              <Meta icon="cube" text={profile?.resumeURL ? 'Resume uploaded' : 'No resume yet'} />
            </div>

            <div className="mt-auto flex items-center justify-between gap-4 pt-6">
              <p className="text-xs text-zinc-500">
                Profile <span className="font-semibold text-zinc-300">{completeness}%</span> complete
                {completeness < 100 && ' — fill the rest to stand out.'}
              </p>
              <Link to="/dashboard/profile" className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10">
                Edit profile <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <Stat label="Projects" value={counts.projects} loading={loading} icon="folder" to="/dashboard/projects" accent="from-violet-500 to-fuchsia-500" />
        <Stat label="Skills" value={counts.skills} loading={loading} icon="bolt" to="/dashboard/skills" accent="from-cyan-400 to-blue-500" />
        <Stat label="Technologies" value={counts.technologies} loading={loading} icon="cube" to="/dashboard/skills" accent="from-emerald-400 to-teal-500" />
        <Stat
          label="Timeline"
          value={counts.experience + counts.education}
          loading={loading}
          icon="briefcase"
          to="/dashboard/experience"
          accent="from-amber-400 to-orange-500"
          hint={`${counts.experience} roles · ${counts.education} education`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Recent projects */}
        <section className="bento lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Recent projects</h2>
              <p className="text-xs text-zinc-500">Latest additions to your showcase</p>
            </div>
            <Link to="/dashboard/projects" className="text-xs font-semibold text-zinc-400 transition hover:text-white">View all →</Link>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[0, 1, 2].map(i => <div key={i} className="skeleton h-16 w-full" />)}
            </div>
          ) : recentProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 py-12 text-center">
              <p className="text-sm text-zinc-500">No projects yet.</p>
              <Link to="/dashboard/projects" className="mt-2 inline-block text-sm font-semibold text-violet-300 hover:text-violet-200">Create your first project</Link>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.05]">
              {recentProjects.map(p => (
                <li key={p.id}>
                  <Link to="/dashboard/projects" className="group -mx-2 flex items-center gap-4 rounded-xl px-2 py-3 transition hover:bg-white/[0.03]">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 ring-1 ring-white/10">
                      {p.imageURL ? (
                        <img src={p.imageURL} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-violet-300"><Icon name="folder" /></div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-zinc-100 group-hover:text-white">{p.name || 'Untitled project'}</div>
                      <div className="truncate text-xs text-zinc-500">{p.description || p.url || 'No description'}</div>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-zinc-500 transition group-hover:bg-white/5 group-hover:text-white">
                      <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quick actions */}
        <section className="bento">
          <h2 className="text-base font-semibold text-white">Quick actions</h2>
          <p className="mb-5 text-xs text-zinc-500">Jump straight into editing</p>
          <div className="grid grid-cols-2 gap-2">
            <QuickAction to="/dashboard/profile" label="Profile" icon="user" />
            <QuickAction to="/dashboard/projects" label="Add project" icon="plus" />
            <QuickAction to="/dashboard/skills" label="Skills" icon="bolt" />
            <QuickAction to="/dashboard/experience" label="Experience" icon="briefcase" />
            <QuickAction to="/dashboard/education" label="Education" icon="cap" />
            <QuickAction to="/dashboard/theme" label="Theme" icon="palette" />
          </div>

          <div className="mt-5 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-cyan-500/5 p-4">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300">Pro tip</div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">Match your portfolio to your personal brand from the Theme tab.</p>
          </div>
        </section>
      </div>
    </div>
  )
}

function Stat({ label, value, loading, icon, to, accent, hint }) {
  return (
    <Link to={to} className="bento group relative overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:border-white/15">
      <div className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${accent} opacity-10 blur-2xl transition-opacity group-hover:opacity-25`} />
      <div className="relative flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-400">{label}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-lg`}>
          <Icon name={icon} className="h-4 w-4" />
        </span>
      </div>
      <div className="relative mt-4 text-4xl font-semibold tracking-tight text-white tabular-nums">
        {loading ? <span className="skeleton inline-block h-9 w-14" /> : value}
      </div>
      <div className="relative mt-1 flex items-center justify-between text-xs text-zinc-500">
        <span>{hint || 'Total entries'}</span>
        <span className="opacity-0 transition group-hover:opacity-100"><Icon name="arrow" className="h-3.5 w-3.5 text-zinc-300" /></span>
      </div>
    </Link>
  )
}

function ProgressRing({ value }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle
          cx="32" cy="32" r={r} fill="none" stroke="url(#ring)" strokeWidth="6" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-bold text-white tabular-nums">{value}%</span>
    </div>
  )
}

function Meta({ icon, text }) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2">
      <Icon name={icon} className="h-4 w-4 shrink-0 text-zinc-500" />
      <span className="truncate">{text}</span>
    </div>
  )
}

function QuickAction({ to, label, icon }) {
  return (
    <Link to={to} className="group flex flex-col items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-violet-500/[0.06]">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 text-zinc-300 transition group-hover:bg-violet-500/20 group-hover:text-violet-200">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="text-xs font-semibold text-zinc-300 group-hover:text-white">{label}</span>
    </Link>
  )
}
