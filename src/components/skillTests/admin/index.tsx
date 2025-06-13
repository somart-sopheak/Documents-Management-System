'use client'

import { getLevelColor } from '@/utils/getLevelColor'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { IoPlayCircleOutline } from 'react-icons/io5'
import NotFoundResult from '../../NotFoundResult'
import Toolbar from '../../Toolbar'
import RecentTests from '../../dashboard/user/RecentTests'
import TechnologyTabs from './TechnologyTabs'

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
  duration: number
  questions: number
  passRate: number
  level: string
  tags: string[]
  technology: string
}

interface Props {
  testResults: TestResult[]
  courses: Course[]
  technologies: string[]
}

const SkillTests: React.FC<Props> = ({ testResults, courses, technologies }) => {
  const [data, setData] = useState<Course[]>(courses)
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
      // Remove the filter if the value is "default"
      if (value === 'default') {
        return prev.filter((item) => item.label !== label)
      }

      // Replace existing filter for the label or add new one
      const updated = prev.filter((item) => item.label !== label)
      return [...updated, { value, label }]
    })
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
  }

  // Todo: set debounce for search
  useEffect(() => {
    let results = courses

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
            const duration = x.duration // assuming duration is in minutes
            if (filter.value === '< 30 min') return duration < 30
            if (filter.value === '30-60 min') return duration >= 30 && duration <= 60
            if (filter.value === '> 60 min') return duration > 60
          }
          if (filter.label === 'Technology') {
            return x.technology === filter.value
          }
          return true
        })
      })
    }

    // Apply search filter
    if (searchTerm.trim() !== '') {
      const lowerSearch = searchTerm.toLowerCase()
      results = results.filter(
        (course) =>
          course.title.toLowerCase().includes(lowerSearch) ||
          course.description.toLowerCase().includes(lowerSearch)
      )
    }

    setData(results)
  }, [filerOptions, searchTerm, courses])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <RecentTests testResults={testResults} />

        <div className="mt-8">
          <Toolbar
            searchTerm={searchTerm}
            handleSearch={handleSearch}
            filters={filters}
            handleFilter={handleFilter}
          />
        </div>

        <TechnologyTabs technologies={technologies} handleFilter={handleFilter} />

        {data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        ) : (
          <NotFoundResult text="Courses Not Found!" />
        )}
      </div>
    </div>
  )
}

const CourseCard: React.FC<Course> = (props) => {
  const { id, title, description, level, duration, questions, passRate, tags } = props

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
        <span>{duration} min</span>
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
