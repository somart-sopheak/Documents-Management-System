'use client'
import { useState } from 'react'

interface TechnologyTabsProps {
  technologies: string[]
  handleFilter: (v: string, l: string) => void
}

const TechnologyTabs: React.FC<TechnologyTabsProps> = (props) => {
  const { technologies, handleFilter } = props
  const [activeTab, setActiveTab] = useState(technologies[0])
  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            setActiveTab('default')
            handleFilter('default', 'Technology')
          }}
          className={`cursor-pointer hover:border-blue-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'default'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-300'
          }`}
        >
          All
        </button>
        {technologies.map((tech) => (
          <button
            key={tech}
            onClick={() => {
              setActiveTab(tech)
              handleFilter(tech, 'Technology')
            }}
            className={`cursor-pointer hover:border-blue-500 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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

export default TechnologyTabs
