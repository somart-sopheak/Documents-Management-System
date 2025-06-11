'use client'

import { useState } from 'react'
import Toolbar from '../Toolbar'

const DocumentAndAiSection = () => {
  const [activeTab, setActiveTab] = useState('Documents')
  const [searchTerm, setSearchTerm] = useState('')

  const documents = [
    {
      id: 1,
      title: 'DBX Developer Guide',
      category: 'Frontend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 2,
      title: 'DBX Developer Guide',
      category: 'Backend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API'],
    },
    {
      id: 3,
      title: 'DBX Developer Guide',
      category: 'Frontend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API'],
    },
    {
      id: 4,
      title: 'DBX Developer Guide',
      category: 'Backend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API'],
    },
    {
      id: 5,
      title: 'DBX Developer Guide',
      category: 'Frontend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API'],
    },
    {
      id: 6,
      title: 'DBX Developer Guide',
      category: 'Backend',
      lastModified: '12-Mar-2024',
      tags: ['Guide', 'API'],
    },
  ]

  const filters = [
    { label: 'Category', options: ['Frontend', 'Backend', 'Full Stack'] },
    { label: 'Tag', options: ['Guide', 'API', 'JavaScript'] },
    { label: 'Last Modify', options: ['Today', 'This Week', 'This Month'] },
  ]

  const handleSearch = (v: string) => {
    setSearchTerm(v)
  }

  return (
    <div className="mt-12">
      <div className="max-w-7xl mx-auto">
        <HeaderTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <Toolbar searchTerm={searchTerm} handleSearch={handleSearch} filters={filters} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <DocumentCard key={doc.id} {...doc} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface HeaderTabsProps {
  activeTab: string
  setActiveTab: (v: string) => void
}

const HeaderTabs: React.FC<HeaderTabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="border-b border-gray-200 mb-8">
      <nav className="flex space-x-8">
        {['Documents', 'AI Assistant'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === tab
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  )
}

interface DocumentCardProps {
  id: number
  title: string
  category: string
  lastModified: string
  tags: string[]
}

const DocumentCard: React.FC<DocumentCardProps> = ({ id, title, category, lastModified, tags }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>

      <div className="mb-3">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium ${
            category === 'Frontend' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
          }`}
        >
          {category}
        </span>
      </div>

      <p className="text-sm text-gray-500 mb-4">Last Modify: {lastModified}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <button className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded-lg transition-colors">
        View
      </button>
    </div>
  )
}

export default DocumentAndAiSection
