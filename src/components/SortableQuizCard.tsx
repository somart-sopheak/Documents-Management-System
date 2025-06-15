// import { QuizQuestion } from '@/utils/ModuleType'
// import { useSortable } from '@dnd-kit/sortable'
// import { CSS } from '@dnd-kit/utilities'
// import React from 'react'

// // Assuming you have these icons defined somewhere
// const EditIcon = () => <span>Edit</span>
// const DeleteIcon = () => <span>Delete</span>
// const DragHandleIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM7 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
//     <path d="M7 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-8 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
//   </svg>
// )

// type SortableQuizCardProps = {
//   question: QuizQuestion
//   index: number
//   quiz: QuizQuestion[]
//   setQuiz: React.Dispatch<React.SetStateAction<QuizQuestion[]>>
//   setIsQuestionModalOpen: (open: boolean) => void
//   setQuestionType: React.Dispatch<React.SetStateAction<'mcq' | 'true-false' | 'code' | null>>
//   setQuestionText: React.Dispatch<React.SetStateAction<string>>
//   setCodeSnippet: React.Dispatch<React.SetStateAction<string>>
//   setCorrectAnswer: React.Dispatch<React.SetStateAction<string>>
//   setMcqOptions: React.Dispatch<React.SetStateAction<string[]>>
// }

// const SortableQuizCard: React.FC<SortableQuizCardProps> = ({
//   question,
//   index,
//   quiz,
//   setQuiz,
//   setIsQuestionModalOpen,
//   setQuestionType,
//   setQuestionText,
//   setCodeSnippet,
//   setCorrectAnswer,
//   setMcqOptions,
// }) => {
//   const [isExpanded, setIsExpanded] = React.useState(false)

//   const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
//     id: question.id,
//   })

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//   }

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       {...attributes}
//       className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-3 cursor-pointer"
//       onClick={() => setIsExpanded((prev) => !prev)}
//     >
//       {/* Header: Always Visible */}
//       <div className="flex justify-between items-start">
//         <h4 className="font-medium text-gray-800">{question.question}</h4>

//         {/* Drag Handle Icon */}
//         <div
//           {...listeners}
//           className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
//         >
//           <DragHandleIcon />
//         </div>
//       </div>

//       {/* Collapsible Content */}
//       {isExpanded && (
//         <div
//           className={`mt-4 space-y-4 overflow-hidden transition-all duration-200 ${
//             isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//           }`}
//         >
//           <div className="w-full h-[1px] bg-gray-300"></div>
//           {/* Code Snippet (if exists) */}
//           {'codeSnippet' in question && question.codeSnippet && (
//             <div>
//               <h5 className="text-sm font-semibold text-gray-700">Code Snippet:</h5>
//               <pre className="mt-1 text-black bg-gray-50 border border-gray-200 p-2 rounded text-md overflow-auto max-h-32">
//                 {question.codeSnippet}
//               </pre>
//             </div>
//           )}

//           {/* MCQ Options */}
//           {'options' in question && question.type === 'mcq' && (
//             <div className="space-y-2">
//               {question.options.map((opt, i) => (
//                 <div key={i} className="text-sm text-gray-700 flex gap-3">
//                   <span>
//                     <strong>{String.fromCharCode(65 + i)}:</strong> {opt}
//                   </span>
//                   {question.correctAnswer === String.fromCharCode(65 + i) && (
//                     <span className="text-green-600 font-semibold">Correct</span>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* True/False Answer */}
//           {question.type === 'true-false' && (
//             <div className="text-sm text-gray-700">
//               <strong>Correct Answer:</strong> {question.correctAnswer}
//             </div>
//           )}

//           {/* Code Interpretation - Expected Answer */}
//           {question.type === 'code-question' && (
//             <div className="text-sm text-gray-700">
//               <strong>Expected Answer:</strong> {question.correctAnswer}
//             </div>
//           )}

//           {/* Action Buttons */}
//           <div className="flex gap-3 mt-4 justify-end">
//             <button
//               onClick={(e) => {
//                 e.stopPropagation() // prevent collapsing
//                 // Set form values and open edit modal
//                 setQuestionText(question.question)
//                 setCodeSnippet('codeSnippet' in question ? question.codeSnippet || '' : '')
//                 setCorrectAnswer(question.correctAnswer)
//                 if (question.type === 'mcq') {
//                   setMcqOptions(question.options)
//                 } else {
//                   setMcqOptions(['', '']) // fallback
//                 }
//                 setQuestionType(question.type)
//                 setIsQuestionModalOpen(true)
//               }}
//               className="text-blue-500 hover:text-blue-700 text-sm"
//               title="Edit"
//             >
//               <EditIcon />
//             </button>
//             <button
//               onClick={(e) => {
//                 e.stopPropagation()
//                 const newQuiz = [...quiz]
//                 newQuiz.splice(index, 1)
//                 setQuiz(newQuiz)
//               }}
//               className="text-red-500 hover:text-red-700 text-sm"
//               title="Delete"
//             >
//               <DeleteIcon />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default SortableQuizCard
import { QuizQuestion } from '@/utils/ModuleType'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import React from 'react'

// Icons
const EditIcon = () => <span>✏️</span>
const DeleteIcon = () => <span>🗑️</span>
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
  setQuiz: (newQuiz: QuizQuestion[] | ((prev: QuizQuestion[]) => QuizQuestion[])) => void
  setIsQuestionModalOpen: (open: boolean) => void
  setQuestionType: React.Dispatch<
    React.SetStateAction<'mcq' | 'true_false' | 'code_question' | null>
  >
  setQuestionText: React.Dispatch<React.SetStateAction<string>>
  setCodeSnippet: React.Dispatch<React.SetStateAction<string>>
  setCorrectAnswer: React.Dispatch<React.SetStateAction<string>>
  setMcqOptions: React.Dispatch<React.SetStateAction<string[]>>
  setLanguage?: React.Dispatch<React.SetStateAction<string>>
}

const SortableQuizCard: React.FC<SortableQuizCardProps> = ({
  question,
  index,
  setQuiz,
  setIsQuestionModalOpen,
  setQuestionType,
  setQuestionText,
  setCodeSnippet,
  setCorrectAnswer,
  setMcqOptions,
  setLanguage,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false)

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: question.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    setQuestionText(question.question)
    setCodeSnippet(question.codeSnippet || '')

    // Handle correctAnswer based on question type
    if (question.type === 'true_false') {
      setCorrectAnswer(question.correctAnswer ? 'true' : 'false')
    } else {
      setCorrectAnswer(question.correctAnswer as string)
    }

    if (question.type === 'mcq') {
      setMcqOptions(question.options)
    } else {
      setMcqOptions([])
    }

    if (setLanguage && question.type === 'code_question' && question.language) {
      setLanguage(question.language)
    }

    setQuestionType(question.type)
    setIsQuestionModalOpen(true)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    setQuiz((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-3 cursor-pointer"
    >
      <div className="flex justify-between items-start">
        <div className="flex-1" onClick={() => setIsExpanded((prev) => !prev)}>
          <h4 className="font-medium text-gray-800">
            {index + 1}. {question.question}
          </h4>
          <div className="text-xs text-gray-500 mt-1">
            Type: {question.type.replace('-', ' ')}
            {question.codeSnippet && ' • Contains code snippet'}
          </div>
        </div>

        <div
          {...listeners}
          className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing ml-2"
        >
          <DragHandleIcon />
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          <div className="w-full h-[1px] bg-gray-300"></div>

          {question.codeSnippet && (
            <div>
              <h5 className="text-sm font-semibold text-gray-700 mb-1">Code Snippet:</h5>
              <pre className="bg-gray-50 border border-gray-200 p-3 rounded text-sm overflow-auto max-h-48">
                <code>{question.codeSnippet}</code>
              </pre>
              {question.type === 'code_question' && question.language && (
                <div className="text-xs text-gray-500 mt-1">Language: {question.language}</div>
              )}
            </div>
          )}

          {question.type === 'mcq' && (
            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-gray-700">Options:</h5>
              {question.options.map((opt, i) => (
                <div
                  key={i}
                  className={`text-sm p-2 rounded ${
                    question.correctAnswer === String.fromCharCode(65 + i)
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-gray-50 text-gray-800'
                  }`}
                >
                  <span className="font-medium">{String.fromCharCode(65 + i)}:</span> {opt}
                </div>
              ))}
            </div>
          )}

          {question.type === 'true_false' && (
            <div className="text-sm">
              <h5 className="font-semibold text-gray-700 mb-1">Correct Answer:</h5>
              <div
                className={`p-2 rounded ${
                  question.correctAnswer // Direct boolean check
                    ? 'bg-green-50 text-green-800 border border-green-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {question.correctAnswer ? 'TRUE' : 'FALSE'}{' '}
                {/* Convert boolean to uppercase string */}
              </div>
            </div>
          )}

          {question.type === 'code_question' && (
            <div className="text-sm">
              <h5 className="font-semibold text-gray-700 mb-1">Expected Answer:</h5>
              <div className="bg-blue-50 text-blue-800 p-2 rounded border border-blue-200">
                {question.correctAnswer}
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-4 justify-end">
            <button
              onClick={handleEdit}
              className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm"
            >
              <EditIcon /> Edit
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100 text-sm"
            >
              <DeleteIcon /> Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default SortableQuizCard
