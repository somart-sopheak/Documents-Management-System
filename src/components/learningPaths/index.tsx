'use client'

import CurrentLearningPath from '../dashboard/user/CurrentLearningPath'
import DocumentAndAiSection from './DocumentAndAiSection'
import LearningPathSection from './LearningPathSection'

interface Props {
  id: string | number
  title: string
  description: string
  duration: string
  level: string
  framework: string
}

export interface LearningPathsProps {
  learningPaths: Props[]
}

const LearningPaths: React.FC<LearningPathsProps> = ({ learningPaths }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Your Learning Journey</h1>
        <CurrentLearningPath />
        <LearningPathSection learningPaths={learningPaths} />
        <DocumentAndAiSection />
      </div>
    </div>
  )
}

export default LearningPaths
