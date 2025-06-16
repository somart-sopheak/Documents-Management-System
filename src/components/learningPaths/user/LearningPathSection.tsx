'use client'

import { getLevelColor } from '@/utils/getLevelColor'
import { useEffect, useState } from 'react'
import { CiBookmark } from 'react-icons/ci'
import { LuClock4 } from 'react-icons/lu'
import { LearningPaths } from '.'
import NotFoundResult from '../../NotFoundResult'
import Toolbar from '../../Toolbar'

interface Props {
  learningPaths: LearningPaths[]
}

const LearningPathSection: React.FC<Props> = ({ learningPaths }) => {
  const [data, setData] = useState<LearningPaths[]>(learningPaths)
  const [activeTab, setActiveTab] = useState('Active')
  const [searchTerm, setSearchTerm] = useState('')
  const [filerOptions, setFilterOptions] = useState<{ value: string; label: string }[]>([
    {
      label: 'Status',
      value: 'active',
    },
  ])
  const [groupedPaths, setGroupedPaths] = useState<Record<string, typeof data>>({})

  const filters = [
    { label: 'Level', options: ['Beginner', 'Intermediate', 'Advanced'] },
    { label: 'Tag', options: ['Frontend', 'Backend', 'Full Stack'] },
    { label: 'Category', options: ['Programming', 'Design', 'Data Science'] },
    { label: 'Duration', options: ['< 30 min', '30-60 min', '> 60 min'] },
  ]

  const handleFilter = (value: string, label: string) => {
    setFilterOptions((prev) => {
      if (value === 'default') {
        return prev.filter((item) => item.label !== label)
      }

      const updated = prev.filter((item) => item.label !== label)
      return [...updated, { value, label }]
    })
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
  }

  // Todo: set debounce for search
  useEffect(() => {
    let results = learningPaths

    // Apply selected filters
    if (filerOptions.length > 0) {
      results = results.filter((x) => {
        return filerOptions.every((filter) => {
          if (filter.label === 'Level') {
            return x.level === filter.value
          }
          if (filter.label === 'Tag') {
            return x.tags?.includes(filter.value)
          }
          if (filter.label === 'Duration') {
            const duration = x.duration
            if (filter.value === '< 30 min') return duration < 30
            if (filter.value === '30-60 min') return duration >= 30 && duration <= 60
            if (filter.value === '> 60 min') return duration > 60
          }
          if (filter.label === 'Category') {
            return x.category === filter.value
          }
          if (filter.label === 'Status') {
            return x.status === filter.value.toLowerCase()
          }
          return true
        })
      })
    }

    // Apply search filter
    if (searchTerm.trim() !== '') {
      setFilterOptions([])
      const lowerSearch = searchTerm.toLowerCase()
      results = results.filter(
        (path) =>
          path.title.toLowerCase().includes(lowerSearch) ||
          path.description.toLowerCase().includes(lowerSearch)
      )
    }

    setData(results)
  }, [filerOptions, searchTerm, learningPaths])

  useEffect(() => {
    const grouped = data.reduce(
      (acc, path) => {
        if (!acc[path.framework]) {
          acc[path.framework] = []
        }
        acc[path.framework].push(path)
        return acc
      },
      {} as Record<string, typeof data>
    )

    setGroupedPaths(grouped)
  }, [data])

  return (
    <div>
      <Toolbar
        searchTerm={searchTerm}
        handleSearch={handleSearch}
        filters={filters}
        handleFilter={handleFilter}
      />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} handleFilter={handleFilter} />

      {data.length > 0 ? (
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
      ) : (
        <NotFoundResult text="Result Not Found!" />
      )}
    </div>
  )
}

interface pathProps {
  id: string | number
  title: string
  description: string
  duration: number
  level: string
}

interface CourseCardProps {
  paths: pathProps[]
}

const CourseCard: React.FC<CourseCardProps> = ({ paths }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {paths.map((x) => (
        <div
          key={x.id}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          {/* path Content */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <h4 className="text-lg font-semibold text-gray-900">{x.title}</h4>
            <button className="text-gray-400 hover:text-gray-600">
              <CiBookmark className="size-6" />
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{x.description}</p>

          {/* path Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <LuClock4 />
              <span>{x.duration} min</span>
            </div>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 ${getLevelColor(
                x.level
              )}`}
            >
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
  handleFilter: (v: string, l: string) => void
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, handleFilter }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold text-gray-900">Learning Paths</h2>

      <div className="flex bg-gray-100 rounded-lg p-1">
        {['Active', 'Available', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab)
              handleFilter(tab, 'Status')
            }}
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
