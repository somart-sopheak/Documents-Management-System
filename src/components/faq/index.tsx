'use client'

import { useState } from 'react'
import { AiOutlineDislike, AiOutlineLike } from 'react-icons/ai'
import { CiBookmark } from 'react-icons/ci'
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md'

export interface Question {
  id: string
  question: string
  updatedDaysAgo: number
  answer: string
}

interface Props {
  allQuestions: Question[]
  popularQuestions: Question[]
}

const FAQ: React.FC<Props> = ({ allQuestions, popularQuestions }) => {
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({})

  const toggleQuestion = (questionId: string) => {
    setExpandedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }))
  }

  return (
    <div className="bg-gray-50 p-6">
      {/* Popular Questions Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900">Popular Questions</h2>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {popularQuestions.map((question) => (
            <div key={question.id} className="px-6">
              <QuestionItem
                question={question}
                isExpanded={expandedQuestions[question.id]}
                toggleQuestion={toggleQuestion}
              />
            </div>
          ))}
        </div>
      </div>

      {/* All Questions Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">All Questions</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {allQuestions.map((question) => (
            <div key={question.id} className="px-6">
              <QuestionItem
                question={question}
                isExpanded={expandedQuestions[question.id]}
                toggleQuestion={toggleQuestion}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

interface QuestionItemProps {
  question: Question
  toggleQuestion: (v: string) => void
  isExpanded: boolean
}

const QuestionItem: React.FC<QuestionItemProps> = ({ question, toggleQuestion, isExpanded }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => toggleQuestion(question.id)}
        className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex-1">
          <h3 className="text-base font-medium text-gray-900 mb-1">{question.question}</h3>
          <p className="text-sm text-gray-500">Updated {question.updatedDaysAgo} days ago</p>
        </div>
        <div className="ml-4">
          {isExpanded ? (
            <MdKeyboardArrowUp className="size-6 text-gray-500" />
          ) : (
            <MdKeyboardArrowDown className="size-6 text-gray-500" />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="pb-4 px-0">
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-gray-700">{question.answer}</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                <AiOutlineLike className="size-6 text-gray-500" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                <AiOutlineDislike className="size-6 text-gray-500" />
              </button>
            </div>
            <button className="text-sm text-gray-600 hover:text-gray-800 transition-colors flex items-center gap-1">
              <CiBookmark className="size-6" />
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FAQ
