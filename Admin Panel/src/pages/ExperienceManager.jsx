import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar'
import { collection, getDocs, deleteDoc, doc, setDoc } from 'firebase/firestore'
import { initFirebase, getDbInstance, isFirebaseConfigured } from '../services/firebase'
import { toast } from 'react-hot-toast'

const inputClass = 'w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600'
const labelClass = 'text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 block'

const formatMonth = (value) => {
  if (!value) return ''
  const [y, m] = value.split('-')
  const d = new Date(Number(y), Number(m) - 1)
  return d.toLocaleString('en-US', { month: 'short', year: 'numeric' })
}

const sortExperience = (items) =>
  [...items].sort((a, b) => {
    if (!!a.current !== !!b.current) return a.current ? -1 : 1
    return (b.startDate || '').localeCompare(a.startDate || '')
  })

export default function ExperienceManager() {
  const [items, setItems] = useState([])
  const [role, setRole] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('')
  const [employmentType, setEmploymentType] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [current, setCurrent] = useState(false)
  const [description, setDescription] = useState('')
  const [tech, setTech] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    if (!isFirebaseConfigured()) return
    initFirebase()
    const db = getDbInstance()
    try {
      const snap = await getDocs(collection(db, 'experience'))
      setItems(sortExperience(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
    } catch (err) {
      console.error('Failed to fetch experience', err)
    }
  }

  useEffect(() => { fetch() }, [])

  const clearForm = () => {
    setRole('')
    setCompany('')
    setLocation('')
    setEmploymentType('')
    setStartDate('')
    setEndDate('')
    setCurrent(false)
    setDescription('')
    setTech('')
    setEditingId(null)
  }

  const populateForEdit = (item) => {
    setEditingId(item.id)
    setRole(item.role || '')
    setCompany(item.company || '')
    setLocation(item.location || '')
    setEmploymentType(item.employmentType || '')
    setStartDate(item.startDate || '')
    setEndDate(item.endDate || '')
    setCurrent(!!item.current)
    setDescription(item.description || '')
    setTech((item.tech || []).join(', '))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async () => {
    if (loading) return
    if (!role || !company) { toast.error('Role and company are required'); return }
    if (!startDate) { toast.error('Start date is required'); return }
    if (!current && endDate && endDate < startDate) { toast.error('End date is before start date'); return }
    if (!isFirebaseConfigured() || !initFirebase()) { toast.error('Firebase not configured'); return }

    setLoading(true)
    try {
      const id = editingId || `${Date.now()}`
      const existing = items.find(i => i.id === editingId)
      const payload = {
        role: role.trim(),
        company: company.trim(),
        location: location.trim(),
        employmentType: employmentType.trim(),
        startDate,
        endDate: current ? '' : endDate,
        current,
        description: description.trim(),
        tech: tech.split(',').map(t => t.trim()).filter(Boolean),
        createdAt: existing?.createdAt || Date.now(),
        updatedAt: Date.now(),
      }
      const db = getDbInstance()
      await setDoc(doc(db, 'experience', id), payload)
      toast.success(editingId ? 'Updated' : 'Created')
      clearForm()
      fetch()
    } catch (err) {
      console.error(err)
      toast.error('Failed to save experience')
    } finally {
      setLoading(false)
    }
  }

  const remove = async (item) => {
    if (!window.confirm(`Delete "${item.role} at ${item.company}"?`)) return
    if (!isFirebaseConfigured()) { toast.error('Firebase not configured'); return }
    try {
      const db = getDbInstance()
      await deleteDoc(doc(db, 'experience', item.id))
      toast.success('Deleted')
      if (editingId === item.id) clearForm()
      fetch()
    } catch (err) {
      console.error(err)
      toast.error('Failed to delete')
    }
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto min-h-screen">
      <NavBar />

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-white tracking-tight">Experience Manager</h1>
          <div className="text-sm text-slate-400">Manage your work history</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl sticky top-32">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                {editingId ? 'Edit Experience' : 'Add Experience'}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Role / Job Title *</label>
                  <input className={inputClass} value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Software Engineer" />
                </div>

                <div>
                  <label className={labelClass}>Company *</label>
                  <input className={inputClass} value={company} onChange={e => setCompany(e.target.value)} placeholder="e.g. Acme Corp" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Location</label>
                    <input className={inputClass} value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Colombo" />
                  </div>
                  <div>
                    <label className={labelClass}>Type</label>
                    <input className={inputClass} value={employmentType} onChange={e => setEmploymentType(e.target.value)} placeholder="e.g. Full-time" list="employment-types" />
                    <datalist id="employment-types">
                      <option value="Full-time" />
                      <option value="Part-time" />
                      <option value="Internship" />
                      <option value="Contract" />
                      <option value="Freelance" />
                    </datalist>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Start Date *</label>
                    <input type="month" className={inputClass} value={startDate} onChange={e => setStartDate(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>End Date</label>
                    <input type="month" className={`${inputClass} disabled:opacity-40`} value={current ? '' : endDate} onChange={e => setEndDate(e.target.value)} disabled={current} />
                  </div>
                </div>

                <label className="flex items-center gap-3 text-sm text-slate-300 cursor-pointer select-none">
                  <input type="checkbox" checked={current} onChange={e => setCurrent(e.target.checked)} className="w-4 h-4 accent-indigo-500" />
                  I currently work here
                </label>

                <div>
                  <label className={labelClass}>Description</label>
                  <textarea className={`${inputClass} resize-none h-32`} value={description} onChange={e => setDescription(e.target.value)} placeholder="What you did, key achievements... (one point per line)" />
                </div>

                <div>
                  <label className={labelClass}>Technologies</label>
                  <input className={inputClass} value={tech} onChange={e => setTech(e.target.value)} placeholder="Comma separated, e.g. React, Node.js, AWS" />
                </div>

                <div className="flex gap-3 pt-4">
                  <button onClick={save} disabled={loading} className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed">
                    {loading ? 'Saving...' : editingId ? 'Update Experience' : 'Add Experience'}
                  </button>
                  <button onClick={clearForm} className="px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white transition-all font-medium">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-7">
            {items.length === 0 ? (
              <div className="text-center py-20 bg-slate-800/20 rounded-2xl border border-dashed border-slate-700/50">
                <h3 className="text-lg font-medium text-slate-300">No experience yet</h3>
                <p className="text-slate-500 text-sm mt-1">Fill out the form to add your first role.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.id} className="group bg-slate-900/50 backdrop-blur-md border border-white/5 p-5 rounded-xl shadow-lg hover:border-indigo-500/30 transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-lg text-slate-200 group-hover:text-indigo-400 transition-colors">{item.role}</h4>
                        <div className="text-sm text-indigo-300">
                          {item.company}
                          {item.employmentType && <span className="text-slate-500"> · {item.employmentType}</span>}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {formatMonth(item.startDate)} – {item.current ? 'Present' : formatMonth(item.endDate) || '—'}
                          {item.location && <span> · {item.location}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button onClick={() => populateForEdit(item)} className="p-2 text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors" title="Edit">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button onClick={() => remove(item)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors" title="Delete">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    {item.description && <p className="text-sm text-slate-400 mt-3 line-clamp-3 whitespace-pre-line">{item.description}</p>}
                    {item.tech?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {item.tech.map(t => (
                          <span key={t} className="text-xs px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
