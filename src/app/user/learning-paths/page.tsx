import LearningPaths from '@/components/learningPaths'

export default function Page() {
  const learningPaths = [
    {
      id: 1,
      title: 'JavaScript Basics',
      description: 'Learn the fundamentals of JavaScript including ES6 syntax, functions, and DOM',
      duration: '12 min',
      level: 'Beginner',
      framework: 'Vectorasoft Framework',
    },
    {
      id: 2,
      title: 'JavaScript Basics',
      description: 'Learn the fundamentals of JavaScript including ES6 syntax, functions, and DOM',
      duration: '12 min',
      level: 'Beginner',
      framework: 'JavaScript',
    },
    {
      id: 3,
      title: 'JavaScript Basics',
      description: 'Learn the fundamentals of JavaScript including ES6 syntax, functions, and DOM',
      duration: '12 min',
      level: 'Beginner',
      framework: 'JavaScript',
    },
  ]

  return <LearningPaths learningPaths={learningPaths} />
}
