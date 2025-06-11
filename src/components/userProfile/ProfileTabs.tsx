interface TabsProps {
  id: string
  label: string
  icon: string
}

interface Props {
  tabs: TabsProps[]
  setActiveTab: (v: string) => void
  activeTab: string
}
const ProfileTabs: React.FC<Props> = ({ tabs, setActiveTab, activeTab }) => {
  return (
    <div className="bg-white rounded-t-xl shadow-sm">
      <nav className="flex overflow-x-auto border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default ProfileTabs
