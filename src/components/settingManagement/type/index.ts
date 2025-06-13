interface UserSettings {
  firstName: string
  lastName: string
  email: string
  phone: string

  emailNotifications: boolean
  pushNotifications: boolean
  smsNotifications: boolean
  marketingEmails: boolean

  profileVisibility: string
  showEmail: boolean
  showPhone: boolean

  language: string
  theme: string

  twoFactorAuth: boolean
}

export interface SettingProps {
  handleInputChange: (l: string, v: boolean | string) => void
  settings: UserSettings
}
