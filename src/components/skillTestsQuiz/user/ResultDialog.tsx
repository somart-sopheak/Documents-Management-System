import Link from 'next/link'
import { IoMdClose } from 'react-icons/io'
import { SiTicktick } from 'react-icons/si'

interface Props {
  onClose: () => void
}

const ResultDialog: React.FC<Props> = ({ onClose }) => {
  const stats = [
    { value: '8/10', label: 'Correct Answers' },
    { value: '80%', label: 'Score' },
    { value: 'Beginner', label: 'Difficulty' },
  ]

  const buttons = [
    {
      label: 'View Answers',
      href: '/quiz/answers',
      className: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      label: 'Retake Test',
      href: '/quiz/start',
      className: 'bg-gray-500 hover:bg-gray-600',
    },
    {
      label: 'Back to Test List',
      href: '/quiz',
      className: 'bg-yellow-500 hover:bg-yellow-600',
    },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative bg-white rounded-xl p-8 max-w-md w-full mx-4">
        {/* Success Icon */}
        <SiTicktick className="size-16 mx-auto bg-green-500 rounded-full p-2 mb-5" />

        {/* Title and Description */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Test Completed!</h2>
          <p className="text-gray-600">
            You've successfully submitted you skill test. See how you did below:
          </p>
        </div>

        {/* Results Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <ResultStatCard key={index} value={stat.value} label={stat.label} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {buttons.map((btn, idx) => (
            <ActionButton key={idx} {...btn} />
          ))}
        </div>

        <div className="absolute top-3 right-3 text-red-500 cursor-pointer" onClick={onClose}>
          <IoMdClose className="size-6" />
        </div>
      </div>
    </div>
  )
}

interface ResultStatCardProps {
  value: string | number
  label: string
}

const ResultStatCard: React.FC<ResultStatCardProps> = ({ value, label }) => {
  return (
    <div className="text-center p-4 border-2 border-dashed border-blue-300 rounded-lg">
      <div className="text-xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  )
}

interface ActionButtonProps {
  label: string
  href: string
  className?: string
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, href, className }) => {
  return (
    <Link
      href={href}
      className={`flex-1 text-white font-medium py-2 px-4 rounded-lg transition-colors text-center ${className}`}
    >
      {label}
    </Link>
  )
}

export default ResultDialog
