'use client'

import { useState } from 'react'
import { CiBookmark } from 'react-icons/ci'
import { LearningPathsProps } from '.'
import Toolbar from '../Toolbar'

const LearningPathSection: React.FC<LearningPathsProps> = ({ learningPaths }) => {
  const [activeTab, setActiveTab] = useState('Active')
  const [searchTerm, setSearchTerm] = useState('')

  const groupedPaths = learningPaths.reduce((acc, path) => {
    if (!acc[path.framework]) {
      acc[path.framework] = []
    }
    acc[path.framework].push(path)
    return acc
  }, {} as Record<string, typeof learningPaths>)

  const filters = [
    { label: 'Level', options: ['Beginner', 'Intermediate', 'Advanced'] },
    { label: 'Tag', options: ['Frontend', 'Backend', 'Full Stack'] },
    { label: 'Category', options: ['Programming', 'Design', 'Data Science'] },
    { label: 'Duration', options: ['< 30 min', '30-60 min', '> 60 min'] },
  ]

  const handleSearch = (v: string) => {
    setSearchTerm(v)
  }

  return (
    <div>
      <Toolbar searchTerm={searchTerm} handleSearch={handleSearch} filters={filters} />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="space-y-8">
        {Object.entries(groupedPaths).map(([framework, paths]) => (
          <div key={framework}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-sm"></div>
              <h3 className="text-lg font-semibold text-gray-900">{framework}</h3>
            </div>

            <CourseCard paths={paths} />
          </div>
        ))}
      </div>
    </div>
  )
}

interface CourseCardProps {
  paths: {
    id: string | number
    title: string
    description: string
    duration: string
    level: string
  }[]
}

const CourseCard: React.FC<CourseCardProps> = ({ paths }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {paths.map((x) => (
        <div
          key={x.id}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          {/* Course Content */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <h4 className="text-lg font-semibold text-gray-900">{x.title}</h4>
            <button className="text-gray-400 hover:text-gray-600">
              <CiBookmark className="size-6" />
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{x.description}</p>

          {/* Course Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{x.duration}</span>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              {x.level}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

interface HeaderProps {
  activeTab: string
  setActiveTab: (v: string) => void
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-gray-900">Learning Paths</h2>

      <div className="flex bg-gray-100 rounded-lg p-1">
        {['Active', 'Available', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LearningPathSection
