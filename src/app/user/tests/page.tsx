import SkillTests from '@/components/skillTests'

export default function Page() {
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
      score: 58,
      duration: '12 min',
      questions: 10,
      passRate: '60%',
    },
  ]

  const courses = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Beginner',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 2,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Intermediate',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 3,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Advance',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 4,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Advance',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 5,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Beginner',
      tags: ['Guide', 'API', 'JavaScript'],
    },
    {
      id: 6,
      title: 'JavaScript Fundamentals',
      description: 'Master core concepts including variables, Loop, Arrays, and functions',
      duration: '12 min',
      questions: 10,
      passRate: 60,
      level: 'Intermediate',
      tags: ['Guide', 'API', 'JavaScript'],
    },
  ]

  const technologies = [
    'JavaScript',
    'PHP/Laravel',
    'Vectorasoft Framework',
    'Node.js',
    'TypeScript',
  ]

  return <SkillTests testResults={testResults} courses={courses} technologies={technologies} />
}
