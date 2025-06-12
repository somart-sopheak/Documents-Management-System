'use client'

import { useState } from 'react'
import ProfileHeader from './ProfileHeader'
import PrfileStatsCards from './PrfileStatsCards'
import ProfileTabContent from './ProfileTabContent'
import ProfileTabs from './ProfileTabs'

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { value: '24', label: 'Courses Completed', color: 'text-blue-600' },
    { value: '156h', label: 'Learning Time', color: 'text-green-600' },
    { value: '18', label: 'Certificates', color: 'text-purple-600' },
    { value: '92%', label: 'Avg Score', color: 'text-orange-600' },
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'courses', label: 'My Courses', icon: '📚' },
    { id: 'certificates', label: 'Certificates', icon: '🏆' },
  ]

  return (
    <div className="pb-6">
      <ProfileHeader />
      <div className="mx-auto px-4 sm:px-6 lg:px-8  mt-5">
        <PrfileStatsCards stats={stats} />
        <ProfileTabs tabs={tabs} setActiveTab={setActiveTab} activeTab={activeTab} />
        <ProfileTabContent activeTab={activeTab} />
      </div>
    </div>
  )
}

export default UserProfile
