import React from 'react'
import NavBar from '../components/NavBar'
import ThemeSelector from '../components/ThemeSelector'

export default function ThemeManager() {
  return (
    <div className="admin-page">
      <NavBar />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Header Section */}
        <div className="lg:col-span-4 space-y-6">
          <div className="lg:sticky lg:top-8">
            <h1 className="page-title mb-2">Theme Manager</h1>
            <p className="text-zinc-400 text-sm mb-6">
              Customize the look and feel of your portfolio. Choose from preset palettes or tweak colors nicely.
            </p>

            <div className="panel">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-white">Live Preview</div>
                  <div className="text-xs text-zinc-400">Changes reflect instantly</div>
                </div>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Selected theme settings are synced to your Firestore database. The main portfolio site listens to these changes in real-time.
              </p>
            </div>
          </div>
        </div>

        {/* Theme Selector Section */}
        <div className="lg:col-span-8">
          <ThemeSelector />
        </div>
      </div>
    </div>
  )
}
