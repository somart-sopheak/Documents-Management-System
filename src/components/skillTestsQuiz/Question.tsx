'use client'

type Props = {
  id: string
  question: string
  options: string[]
  selectedAnswer?: string
  codeSnippet?: string[]
  onAnswerChange: (questionId: string, value: string) => void
}

const Question: React.FC<Props> = (props) => {
  const { id, question, options, selectedAnswer, onAnswerChange, codeSnippet } = props
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <h3 className="text-lg font-medium text-gray-900 mb-4">{question}</h3>

      {codeSnippet && (
        <div className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-4 font-mono text-sm">
          <div className="space-y-1">
            {codeSnippet.map((line, index) => (
              <div key={index}>{line}</div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {options.map((option) => (
          <label key={option} className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name={id}
              value={option}
              checked={selectedAnswer === option}
              onChange={(e) => onAnswerChange(id, e.target.value)}
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default Question
