import React from 'react'
import NavBar from '../components/NavBar'
import DashboardOverview from '../components/DashboardOverview'

export default function Dashboard() {
  return (
    <div className="admin-page">
      <NavBar />
      <DashboardOverview />
    </div>
  )
}
