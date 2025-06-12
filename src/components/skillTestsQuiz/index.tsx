'use client'

import { useState } from 'react'
import Question from './Question'
import ResultDialog from './ResultDialog'
import { MdOutlineArrowBackIosNew } from 'react-icons/md'
import { LuClock4 } from 'react-icons/lu'

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  codeSnippet?: string[]
}

interface Props {
  questions: QuizQuestion[]
}

const SkillTestsQuiz: React.FC<Props> = ({ questions }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showDialog, setShowDialog] = useState(false)

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }))
  }

  const handleSubmit = () => {
    console.log('Quiz answers:', answers)
    setShowDialog(true)
  }

  return (
    <div className="p-6">
      <div className="flex justify-between gap-4 items-center bg-blue-900 p-4 rounded-xl mb-5">
        <div className="flex items-center gap-2">
          <MdOutlineArrowBackIosNew /> Quit
        </div>
        <div className="font-bold text-2xl">JavaScript Basics - Beginner</div>
        <div className="flex items-center gap-2">
          <LuClock4 /> 10:00 remaining
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 mb-8">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">Instructions:</span> Answer all the questions below to the
          best of your ability. You cannot return once submitted. Some questions may have multiple
          correct answers.
        </p>
      </div>

      {/* Render Questions */}
      <div className="space-y-8">
        {questions.map((q) => (
          <Question
            key={q.id}
            id={q.id}
            question={q.question}
            options={q.options}
            codeSnippet={q.codeSnippet}
            selectedAnswer={answers[q.id]}
            onAnswerChange={handleAnswerChange}
          />
        ))}
      </div>

      {/* Submit Button */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
        >
          Submit
        </button>
      </div>

      {showDialog && <ResultDialog onClose={() => setShowDialog(false)} />}
    </div>
  )
}

export default SkillTestsQuiz
