import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, configured } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    try {
      await login(email, password)
      nav('/dashboard')
    } catch (err) {
      // login already toasts
    } finally {
      setLoading(false)
    }
  }

  const features = ['Projects & case studies', 'Skills, experience & education', 'Live theme customization']

  return (
    <div className="relative grid min-h-screen bg-zinc-950 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden border-r border-white/[0.06] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-violet-600/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />

        <div className="relative flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-fuchsia-500/30">
            <span className="text-sm font-black text-white">TA</span>
          </div>
          <span className="font-semibold text-white">Thadsha Admin</span>
        </div>

        <div className="relative">
          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-white">
            Your portfolio,<br /><span className="text-gradient">beautifully managed.</span>
          </h1>
          <ul className="mt-8 space-y-3">
            {features.map(t => (
              <li key={t} className="flex items-center gap-3 text-sm text-zinc-400">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-violet-500/20 text-violet-300">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative text-xs text-zinc-600">Protected content management system</div>
      </div>

      {/* Form */}
      <div className="relative flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px] lg:hidden" />
        <div className="relative w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-lg shadow-fuchsia-500/30">
              <span className="text-sm font-black text-white">TA</span>
            </div>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-white">Welcome back</h2>
          <p className="mt-2 text-sm text-zinc-400">Sign in to manage your portfolio content.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            {!configured && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-200">
                <span>⚠️</span>
                <p>Firebase not configured — login disabled. Fill .env variables to enable authentication.</p>
              </div>
            )}

            <div className="space-y-2">
              <label className="field-label">Email address</label>
              <input
                type="email"
                autoComplete="email"
                className="field disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="admin@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={!configured || loading}
              />
            </div>

            <div className="space-y-2">
              <label className="field-label">Password</label>
              <input
                type="password"
                autoComplete="current-password"
                className="field disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={!configured || loading}
              />
            </div>

            <button
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-semibold text-zinc-900 shadow-lg shadow-white/10 transition hover:-translate-y-0.5 hover:shadow-white/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              disabled={!configured || loading}
            >
              {loading ? (
                <>
                  <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Signing in...</span>
                </>
              ) : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
