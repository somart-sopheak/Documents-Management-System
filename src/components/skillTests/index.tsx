'use client'

import { useState } from 'react'
import Toolbar from '../Toolbar'
import RecentTests from '../dashboard/user/RecentTests'
import { IoPlayCircleOutline } from 'react-icons/io5'
import Link from 'next/link'

interface TestResult {
  title: string
  description: string
  score: number
  duration: string
  questions: number
  passRate: string
}

interface Course {
  id: number
  title: string
  description: string
  duration: string
  questions: number
  passRate: number
  level: string
  tags: string[]
}

interface Props {
  testResults: TestResult[]
  courses: Course[]
  technologies: string[]
}

const SkillTests: React.FC<Props> = ({ testResults, courses, technologies }) => {
  const [activeTab, setActiveTab] = useState('JavaScript')
  const [searchTerm, setSearchTerm] = useState('')
  const [filerOptions, setFilterOptions] = useState<{ value: string; label: string }[]>([])

  const filters = [
    {
      label: 'Level',
      options: ['Beginner', 'Intermediate', 'Advance'],
    },
    {
      label: 'Tag',
      options: ['Guide', 'API', 'JavaScript'],
    },
    {
      label: 'Duration',
      options: ['< 30 min', '30-60 min', '> 60 min'],
    },
  ]

  const handleFilter = (value: string, label: string) => {
    setFilterOptions((prev) => {
      const exists = prev.some((item) => item.value === value && item.label === label)
      if (exists) return prev
      return [...prev, { value, label }]
    })

    console.log(filerOptions)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <RecentTests testResults={testResults} />

        <div className="mt-8">
          <Toolbar
            searchTerm={searchTerm}
            handleSearch={() => null}
            filters={filters}
            handleFilter={handleFilter}
          />
        </div>

        <TechnologyTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          technologies={technologies}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface TechnologyTabsProps {
  technologies: string[]
  activeTab: string
  setActiveTab: (v: string) => void
}

const TechnologyTabs: React.FC<TechnologyTabsProps> = (props) => {
  const { technologies, activeTab, setActiveTab } = props
  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <button
            key={tech}
            onClick={() => setActiveTab(tech)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tech
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-300'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>
    </div>
  )
}

const CourseCard: React.FC<Course> = (props) => {
  const { id, title, description, level, duration, questions, passRate, tags } = props

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800'
      case 'Intermediate':
        return 'bg-orange-100 text-orange-800'
      case 'Advance':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div
      key={id}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    >
      <div className="flex justify-end items-center mb-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(
            level
          )}`}
        >
          {level}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <span>{duration}</span>
        <span>•</span>
        <span>{questions} Questions</span>
        <span>•</span>
        <span>Pass: {passRate}%</span>
      </div>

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

      <Link href="/user/tests/1">
        <button className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
          <IoPlayCircleOutline className="size-5" /> Start Test
        </button>
      </Link>
    </div>
  )
}

export default SkillTests
