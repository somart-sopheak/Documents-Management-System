import { IoTimeOutline } from 'react-icons/io5'
import { CiCircleQuestion } from 'react-icons/ci'
import { AiOutlineTrophy } from 'react-icons/ai'

interface TestResultProps {
  title: string
  description: string
  score: number
  duration: string
  questions: number
  passRate: string
}

interface RecentTestsProps {
  testResults: TestResultProps[]
}

const RecentTests: React.FC<RecentTestsProps> = ({ testResults }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Test Results</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testResults.map((result, index) => (
          <TestResultCard key={index} {...result} />
        ))}
      </div>
    </div>
  )
}

interface TestResultProps {
  title: string
  description: string
  score: number
  duration: string
  questions: number
  passRate: string
}

const TestResultCard: React.FC<TestResultProps> = ({
  title,
  description,
  score,
  duration,
  questions,
  passRate,
}) => {
  let scoreColor = 'text-red-500'
  let buttonColor = 'bg-red-100 text-red-700 hover:bg-red-200'
  let buttonText = 'Retry Test'

  if (score >= 75) {
    scoreColor = 'text-green-500'
    buttonColor = 'bg-green-100 text-green-700 hover:bg-green-200'
    buttonText = 'View  Certificate'
  } else if (score >= 50) {
    scoreColor = 'text-yellow-500'
    buttonColor = 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
    buttonText = 'Keep Practicing'
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="mb-4">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <span className={`text-xl font-bold ${scoreColor}`}>{score}</span>
        </div>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <IoTimeOutline className="size-4" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <CiCircleQuestion className="size-4" />
          <span>{questions} Questions</span>
        </div>
        <div className="flex items-center gap-1">
          <AiOutlineTrophy className="size-4" />
          <span>Pass: {passRate}</span>
        </div>
      </div>

      <button
        className={`w-full ${buttonColor} font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer`}
      >
        {buttonText}
      </button>
    </div>
  )
}

export default RecentTests
