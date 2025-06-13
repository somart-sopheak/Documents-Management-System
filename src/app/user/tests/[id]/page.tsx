import SkillTestsQuiz from '@/components/skillTestsQuiz/user'


export default function Page() {
  const questions = [
    {
      id: 'question1',
      question: "1. What does 'const' mean in JavaScript?",
      options: [
        'It defines a mutable variable',
        'It defines an immutable variable',
        'It defines a global variable',
        'It defines a class method',
      ],
    },
    {
      id: 'question2',
      question: '2. JavaScript arrays are always sorted in ascending order.',
      options: ['True', 'False'],
    },
    {
      id: 'question3',
      question: '3. What will be logged to the console?',
      codeSnippet: [
        'const nums = [1, 2, 3];',
        'const doubled = nums.map(n => n*2);',
        'console.log(doubled);',
      ],
      options: ['[1, 2, 3]', '[2, 4, 6]', '[2, 3, 4]', 'Error'],
    },
  ]

  return <SkillTestsQuiz questions={questions} />
}
