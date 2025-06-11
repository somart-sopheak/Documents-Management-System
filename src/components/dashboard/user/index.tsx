import { User } from '@/context/AuthContext'
import CurrentLearningPath from './CurrentLearningPath'
import RecentTests from './RecentTests'
import StatsCards from './StatsCard'

export default function UserDashboard({ user }: { user: User }) {
  const statsData = [
    {
      title: 'Assigned Tasks',
      description: 'Next Deadline: 5 June',
      number: 4,
      color: 'orange',
    },
    {
      title: 'Active Path',
      description: 'Learning Path in Progress',
      number: 4,
      color: 'blue',
    },
    {
      title: 'Certificates',
      description: 'Earned Certificates',
      number: 4,
      color: 'green',
    },
  ]

  const testResults = [
    {
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      score: 35,
      duration: '12 min',
      questions: 10,
      passRate: '60%',
    },
    {
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      score: 98,
      duration: '12 min',
      questions: 10,
      passRate: '60%',
    },
    {
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      score: 60,
      duration: '12 min',
      questions: 10,
      passRate: '60%',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Hello, {user.name || 'User'}</h1>
        <StatsCards statsData={statsData} />
        <CurrentLearningPath />
        <RecentTests testResults={testResults} />
      </div>
    </div>
  )
}
