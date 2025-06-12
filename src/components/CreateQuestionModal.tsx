// components/moduleManagement/admin/CreateQuestionModal.tsx
import { CustomDropdown } from '@/components/CustomDropdown'
import { icon } from '@/components/Icon'
import { ReactNode } from 'react'

// Base Modal Component
interface ModalProps {
  children: ReactNode
  isOpen: boolean
  onClose: () => void
}

export const Modal = ({ children, isOpen, onClose }: ModalProps) => {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 modalBackgroundColor"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-[1200px] mx-4 max-h-[100vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

// MCQ Modal
interface MCQModalProps {
  isOpen: boolean
  onClose: () => void
  questionText: string
  setQuestionText: (text: string) => void
  codeSnippet: string
  setCodeSnippet: (snippet: string) => void
  mcqOptions: string[]
  addMcqOption: () => void
  updateMcqOption: (index: number, value: string) => void
  correctAnswer: string
  setCorrectAnswer: (answer: string) => void
  onCreate: () => void
}

export const MCQModal = ({
  isOpen,
  onClose,
  questionText,
  setQuestionText,
  codeSnippet,
  setCodeSnippet,
  mcqOptions,
  addMcqOption,
  updateMcqOption,
  correctAnswer,
  setCorrectAnswer,
  onCreate,
}: MCQModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="p-6 ">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Multiple Choice Question</h2>
      </div>
      <div className="space-y-6 flex-row flex gap-5">
        <div className="flex-1 gap-3">
          {/* Question */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
            <textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Enter question here"
              className="w-full px-3 py-2 text-black border placeholder:text-gray-400 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
            />
          </div>

          {/* Code Snippet */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Code Snippet (Optional)
            </label>
            <textarea
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="Paste code snippet here (optional)"
              className="w-full px-3 py-2 text-black border placeholder:text-gray-400 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
            />
          </div>

          {/* Correct Answer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>

            {mcqOptions.filter((opt) => opt.trim() !== '').length === 0 ? (
              <div className="px-3 py-2 text-sm text-red-500 bg-red-50 border border-red-100 rounded-md">
                Please input options first
              </div>
            ) : (
              <div
                className={`relative rounded-md border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 ${
                  correctAnswer === 'choose' ? 'text-gray-400' : 'text-gray-700'
                }`}
              >
                <select
                  value={correctAnswer}
                  onChange={(e) => setCorrectAnswer(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-md appearance-none focus:outline-none focus:ring-0"
                >
                  <option value="" disabled hidden>
                    Choose correct answer
                  </option>
                  {mcqOptions.map(
                    (opt, index) =>
                      opt.trim() !== '' && (
                        <option key={index} value={String.fromCharCode(65 + index)}>
                          Option {String.fromCharCode(65 + index)}
                        </option>
                      )
                  )}
                </select>
                {/* Custom arrow icon */}
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex-1">
          {/* Options */}
          <div className="space-y-4">
            {mcqOptions.map((option, index) => (
              <div key={index}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Option {String.fromCharCode(65 + index)}
                </label>
                <input
                  type="text"
                  value={option}
                  onChange={(e) => updateMcqOption(index, e.target.value)}
                  className="w-full px-3 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            ))}
            <button
              onClick={addMcqOption}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <icon.plusSign />
              Add Option
            </button>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onClose}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onCreate}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Question
        </button>
      </div>
    </div>
  </Modal>
)

// TrueFalse Modal
interface TrueFalseModalProps {
  isOpen: boolean
  onClose: () => void
  questionText: string
  setQuestionText: (text: string) => void
  codeSnippet: string
  setCodeSnippet: (snippet: string) => void
  correctAnswer: string
  setCorrectAnswer: (answer: string) => void
  onCreate: () => void
}

export const TrueFalseModal = ({
  isOpen,
  onClose,
  questionText,
  setQuestionText,
  codeSnippet,
  setCodeSnippet,
  correctAnswer,
  setCorrectAnswer,
  onCreate,
}: TrueFalseModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create True/False Question</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <icon.closeSign />
        </button>
      </div>
      <div className="space-y-6">
        {/* Question */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Enter question here"
            className="w-full px-3 text-black placeholder:text-gray-400 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
          />
        </div>
        {/* Code Snippet */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Code Snippet (Optional)
          </label>
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Paste code snippet here (optional)"
            className="w-full px-3 text-black placeholder:text-gray-400 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
          />
        </div>
        {/* Correct Answer */}
        <CustomDropdown
          label="Correct Answer"
          options={['True', 'False']}
          selectedValue={correctAnswer}
          onChange={(value) => setCorrectAnswer(value)}
        />
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onClose}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onCreate}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Question
        </button>
      </div>
    </div>
  </Modal>
)

// CodeInterpretation Modal
interface CodeModalProps {
  isOpen: boolean
  onClose: () => void
  questionText: string
  setQuestionText: (text: string) => void
  codeSnippet: string
  setCodeSnippet: (snippet: string) => void
  language: 'javascript' | 'python' | 'dart' | 'typescript' | 'php'
  setLanguage: (language: 'javascript' | 'python' | 'dart' | 'typescript' | 'php') => void
  correctAnswer: string
  setCorrectAnswer: (answer: string) => void
  onCreate: () => void
}

export const CodeModal = ({
  isOpen,
  onClose,
  questionText,
  setQuestionText,
  codeSnippet,
  setCodeSnippet,
  language,
  setLanguage,
  correctAnswer,
  setCorrectAnswer,
  onCreate,
}: CodeModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Code Interpretation Question</h2>
      </div>
      <div className="space-y-2">
        {/* Question */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Enter question here"
            className="w-full px-3 text-black placeholder:text-gray-400 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
          />
        </div>

        {/* Code Snippet */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Code Snippet</label>
          <textarea
            value={codeSnippet}
            rows={3}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Paste code snippet here"
            className="w-full text-black placeholder:text-gray-400 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
          />
        </div>

        {/* Language */}
        <CustomDropdown
          label="Language"
          options={['javascript', 'python', 'dart', 'typescript', 'php']}
          selectedValue={language}
          onChange={(value) =>
            setLanguage(value as 'javascript' | 'python' | 'dart' | 'typescript' | 'php')
          }
        />

        {/* Expected Answer */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Expected Answer</label>
          <textarea
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            placeholder="Enter expected answer here"
            className="w-full text-black placeholder:text-gray-400  px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24"
          />
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={onClose}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onCreate}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Question
        </button>
      </div>
    </div>
  </Modal>
)

// Type for modal selector
export type QuestionModalComponent = typeof MCQModal | typeof TrueFalseModal | typeof CodeModal
