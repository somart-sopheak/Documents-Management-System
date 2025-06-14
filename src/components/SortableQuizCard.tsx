import { QuizQuestion } from '@/utils/QuestionType'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import React from 'react'

// Assuming you have these icons defined somewhere
const EditIcon = () => <span>Edit</span>
const DeleteIcon = () => <span>Delete</span>
const DragHandleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
    <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM7 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
    <path d="M7 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-8 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
  </svg>
)

type SortableQuizCardProps = {
  question: QuizQuestion
  index: number
  quiz: QuizQuestion[]
  setQuiz: React.Dispatch<React.SetStateAction<QuizQuestion[]>>
  setIsQuestionModalOpen: (open: boolean) => void
  setQuestionType: React.Dispatch<React.SetStateAction<'mcq' | 'true-false' | 'code' | null>>
  setQuestionText: React.Dispatch<React.SetStateAction<string>>
  setCodeSnippet: React.Dispatch<React.SetStateAction<string>>
  setCorrectAnswer: React.Dispatch<React.SetStateAction<string>>
  setMcqOptions: React.Dispatch<React.SetStateAction<string[]>>
}

const SortableQuizCard: React.FC<SortableQuizCardProps> = ({
  question,
  index,
  quiz,
  setQuiz,
  setIsQuestionModalOpen,
  setQuestionType,
  setQuestionText,
  setCodeSnippet,
  setCorrectAnswer,
  setMcqOptions,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false)

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: question.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-3 cursor-pointer"
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      {/* Header: Always Visible */}
      <div className="flex justify-between items-start">
        <h4 className="font-medium text-gray-800">{question.question}</h4>

        {/* Drag Handle Icon */}
        <div
          {...listeners}
          className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
        >
          <DragHandleIcon />
        </div>
      </div>

      {/* Collapsible Content */}
      {isExpanded && (
        <div
          className={`mt-4 space-y-4 overflow-hidden transition-all duration-200 ${
            isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="w-full h-[1px] bg-gray-300"></div>
          {/* Code Snippet (if exists) */}
          {'codeSnippet' in question && question.codeSnippet && (
            <div>
              <h5 className="text-sm font-semibold text-gray-700">Code Snippet:</h5>
              <pre className="mt-1 text-black bg-gray-50 border border-gray-200 p-2 rounded text-md overflow-auto max-h-32">
                {question.codeSnippet}
              </pre>
            </div>
          )}

          {/* MCQ Options */}
          {'options' in question && question.type === 'mcq' && (
            <div className="space-y-2">
              {question.options.map((opt, i) => (
                <div key={i} className="text-sm text-gray-700 flex gap-3">
                  <span>
                    <strong>{String.fromCharCode(65 + i)}:</strong> {opt}
                  </span>
                  {question.correctAnswer === String.fromCharCode(65 + i) && (
                    <span className="text-green-600 font-semibold">Correct</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* True/False Answer */}
          {question.type === 'true-false' && (
            <div className="text-sm text-gray-700">
              <strong>Correct Answer:</strong> {question.correctAnswer}
            </div>
          )}

          {/* Code Interpretation - Expected Answer */}
          {question.type === 'code' && (
            <div className="text-sm text-gray-700">
              <strong>Expected Answer:</strong> {question.correctAnswer}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mt-4 justify-end">
            <button
              onClick={(e) => {
                e.stopPropagation() // prevent collapsing
                // Set form values and open edit modal
                setQuestionText(question.question)
                setCodeSnippet('codeSnippet' in question ? question.codeSnippet || '' : '')
                setCorrectAnswer(question.correctAnswer)
                if (question.type === 'mcq') {
                  setMcqOptions(question.options)
                } else {
                  setMcqOptions(['', '']) // fallback
                }
                setQuestionType(question.type)
                setIsQuestionModalOpen(true)
              }}
              className="text-blue-500 hover:text-blue-700 text-sm"
              title="Edit"
            >
              <EditIcon />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                const newQuiz = [...quiz]
                newQuiz.splice(index, 1)
                setQuiz(newQuiz)
              }}
              className="text-red-500 hover:text-red-700 text-sm"
              title="Delete"
            >
              <DeleteIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default SortableQuizCard
