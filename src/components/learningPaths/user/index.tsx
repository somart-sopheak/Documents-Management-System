'use client'

import CurrentLearningPath from '../../dashboard/user/CurrentLearningPath'
import DocumentAndAiSection from './DocumentAndAiSection'
import LearningPathSection from './LearningPathSection'

export interface LearningPaths {
  id: string | number
  title: string
  description: string
  duration: number
  level: string
  framework: string
  category: string
  status: string
  tags: string[]
}

export interface Document {
  id: number
  title: string
  category: string
  lastModified: string
  tags: string[]
}

export interface LearningPathsProps {
  learningPaths: LearningPaths[]
  documents: Document[]
}

const LearningPaths: React.FC<LearningPathsProps> = ({ learningPaths, documents }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Your Learning Journey</h1>
        <CurrentLearningPath />
        <LearningPathSection learningPaths={learningPaths} />
        <DocumentAndAiSection documents={documents} />
      </div>
    </div>
  )
}

export default LearningPaths
