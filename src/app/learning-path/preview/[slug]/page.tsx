'use client'

import { icon } from '@/components/Icon'
import {
  CodeQuestionRenderer,
  CodeRenderer,
  HeaderRenderer,
  ListRenderer,
  MCQRenderer,
  ParagraphRenderer,
  TableRenderer,
  TrueFalseRenderer,
} from '@/components/ModuleComponent'
import { learningPathData, moduleData } from '@/data/SampleData'
import { ContentBlock } from '@/utils/module'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

type Path = {
  id: number
  title: string
  create_date: string
  last_modify: string
  description: string
  step: number[]
  level: string
  tag: string[]
  assignee: string[]
  category: string
  status: number
}

type Module = {
  id: number
  name: string
  category: string
  status: number
  create_date: string
  tag: string[]
  learning_path: number[]
  description: string
  last_modify: string
  content: ContentBlock[]
}

export default function PreviewPage() {
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const stepParam = searchParams.get('step') // e.g. "1,2,3"
  const [learningPath, setLearningPath] = useState<Path | null>(null)
  const [associatedModules, setAssociatedModules] = useState<Module[]>([])
  const [selectedModule, setSelectedModule] = useState<Module | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (id) {
      const foundPath = learningPathData.find((path) => path.id === parseInt(id))
      if (foundPath) {
        setLearningPath(foundPath)

        // Parse step values
        const stepIds = stepParam ? stepParam.split(',').map(Number) : []

        // Get modules based on step IDs
        const matchedModules = moduleData.filter((mod) => stepIds.includes(mod.id))

        setAssociatedModules(matchedModules)
        if (matchedModules.length > 0) {
          setSelectedModule(matchedModules[0])
        }
      }
    }
  }, [id, stepParam])

  //Scroll to top of content area when selectedModule changes
  useEffect(() => {
    const contentArea = document.querySelector('main.overflow-y-auto')
    if (contentArea) {
      contentArea.scrollTop = 0
    }
  }, [selectedModule])

  if (!learningPath) {
    return <div>Loading or Learning Path Not Found</div>
  }

  // Only run grouping logic when selectedModule changes
  if (!selectedModule) return

  const contentBlocks = selectedModule.content || []
  const sections: { heading?: any; content: any[] }[] = []
  let currentSection: { heading?: any; content: any[] } = { content: [] }

  for (const block of contentBlocks) {
    if (block.type === 'header' && block.level === 1) {
      if (currentSection.heading || currentSection.content.length > 0) {
        sections.push(currentSection)
      }
      currentSection = { heading: block, content: [] }
    } else {
      currentSection.content.push(block)
    }
  }

  if (currentSection.heading || currentSection.content.length > 0) {
    sections.push(currentSection)
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header - Sticky at top */}
      <section className="sticky top-0 z-10 bg-blue-800 shadow-sm px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
        <a
          onClick={() => router.back()}
          className="px-4 py-2 text-gray-400 hover:text-white font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Go back"
        >
          <icon.goBackIcon size={28} />
        </a>
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center flex-1 tracking-tight">
          {learningPath.title}
        </h2>
      </section>

      {/* Main body with sidebar and scrollable content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Fixed height, scrolls if needed */}
        <div className="w-1/4 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
          <h1 className="text-black text-2xl font-semibold mb-4">Modules</h1>
          <div className="bg-gray-300 h-[1px] w-full mb-4"></div>
          <div className="space-y-2">
            {associatedModules.map((mod) => (
              <div
                key={mod.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors border border-gray-400 ${
                  selectedModule?.id === mod.id ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-200'
                }`}
                onClick={() => setSelectedModule(mod)}
              >
                <h3 className="font-medium text-black">{mod.name}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto px-6 py-8 bg-white custom-scrollbar">
          {sections.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
              <svg
                className="w-20 h-20 mb-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Content Available</h3>
              <p className="text-gray-500 text-base max-w-md text-center">
                "There’s nothing to display here yet. Try another module or check back later!"
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full px-4 space-y-5">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
                >
                  {/* Section Heading */}
                  {section.heading && <HeaderRenderer block={section.heading} />}

                  {/* Section Content Blocks */}
                  <div className="prose prose-lg max-w-none">
                    {section.content.map((block, idx) => {
                      switch (block.type) {
                        case 'header':
                          return <HeaderRenderer key={idx} block={block} />
                        case 'paragraph':
                          return <ParagraphRenderer key={idx} block={block} />
                        case 'list':
                          return <ListRenderer key={idx} block={block} />
                        case 'code':
                          return <CodeRenderer key={idx} block={block} />
                        case 'mcq':
                          return <MCQRenderer key={idx} block={block} />
                        case 'true_false':
                          return <TrueFalseRenderer key={idx} block={block} />
                        case 'code_question':
                          return <CodeQuestionRenderer key={idx} block={block} />
                        case 'table':
                          return <TableRenderer key={idx} block={block} />
                        default:
                          return null
                      }
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
