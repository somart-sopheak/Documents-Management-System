'use client'

import { useState } from 'react'
import SettingProfile from './SetttingProfile'
import SettingPrivacy from './SettingPrivacy'
import SettingPreferences from './SettingPreferences'
import SettingSecurity from './SettingSecurity'
import SettingActionButton from './SettingActionButton'

export default function settingManagement() {
  const [settings, setSettings] = useState({
    // Profile Settings
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',

    // Notification Settings
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    marketingEmails: false,

    // Privacy Settings
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,

    // Preferences
    language: 'en',
    theme: 'light',

    // Security
    twoFactorAuth: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    console.log('Settings saved:', settings)
    // Handle save logic here
  }

  return (
    <div className="p-6">
      <Header />
      <div className="space-y-6">
        <SettingProfile handleInputChange={handleInputChange} settings={settings} />
        <SettingPrivacy handleInputChange={handleInputChange} settings={settings} />
        <SettingPreferences handleInputChange={handleInputChange} settings={settings} />
        <SettingSecurity handleInputChange={handleInputChange} settings={settings} />
        <SettingActionButton handleSave={handleSave} />
      </div>
    </div>
  )
}

const Header = () => {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      <p className="text-gray-600 mt-2">Manage your account settings and preferences</p>
    </div>
  )
}
