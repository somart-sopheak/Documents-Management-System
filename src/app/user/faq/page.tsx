import FAQ from '@/components/faq'

export default function Page() {
  const popularQuestions = [
    {
      id: 'popular-1',
      question: 'What is this platform used for?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
    {
      id: 'popular-2',
      question: 'How do I register or sign in?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
    {
      id: 'popular-3',
      question: 'What roles are supported?',
      answer: 'Admin, Developer, and Reviewer — each with different permissions.',
      updatedDaysAgo: 2,
    },
  ]

  const allQuestions = [
    {
      id: 'all-1',
      question: 'What is this platform used for?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
    {
      id: 'all-2',
      question: 'How do I register or sign in?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
    {
      id: 'all-3',
      question: 'How do I register or sign in?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
    {
      id: 'all-4',
      question: 'How do I register or sign in?',
      answer:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis dolor aut sunt totam id earum! Nostrum, officia. Ipsam quisquam quaerat placeat! Voluptatem laborum similique dolorum quia unde, ducimus blanditiis sunt?',
      updatedDaysAgo: 2,
    },
  ]

  return <FAQ popularQuestions={popularQuestions} allQuestions={allQuestions} />
}
