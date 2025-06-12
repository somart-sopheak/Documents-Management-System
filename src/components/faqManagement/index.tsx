'use client'

import { useState } from 'react'
import FaqsList from './FaqsList'
import FaqsForm from './FaqsForm'

export interface FAQ {
  id: string
  question: string
  answer: string
  isOpen: boolean
}

export default function FaqManagement() {
  // Initial FAQ data
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: 'What is Next.js?',
      answer:
        'Next.js is a React framework that enables server-side rendering, static site generation, and other performance optimizations for React applications.',
      isOpen: false,
    },
    {
      id: '2',
      question: 'What is Tailwind CSS?',
      answer:
        'Tailwind CSS is a utility-first CSS framework that allows you to build custom designs without leaving your HTML. It provides low-level utility classes that let you build completely custom designs.',
      isOpen: false,
    },
  ])

  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null)
  const [newQuestion, setNewQuestion] = useState('')
  const [newAnswer, setNewAnswer] = useState('')

  // Toggle FAQ open/closed state
  const toggleFAQ = (id: string) => {
    setFaqs(faqs.map((faq) => (faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq)))
  }

  // Add new FAQ
  const addFAQ = () => {
    if (newQuestion.trim() === '' || newAnswer.trim() === '') return

    const newFAQ: FAQ = {
      id: Date.now().toString(),
      question: newQuestion,
      answer: newAnswer,
      isOpen: false,
    }

    setFaqs([...faqs, newFAQ])
    setNewQuestion('')
    setNewAnswer('')
  }

  // Start editing an FAQ
  const startEdit = (faq: FAQ) => {
    setEditingFaq(faq)
    setNewQuestion(faq.question)
    setNewAnswer(faq.answer)
  }

  // Update an FAQ
  const updateFAQ = () => {
    if (!editingFaq || newQuestion.trim() === '' || newAnswer.trim() === '') return

    setFaqs(
      faqs.map((faq) =>
        faq.id === editingFaq.id ? { ...faq, question: newQuestion, answer: newAnswer } : faq
      )
    )

    setEditingFaq(null)
    setNewQuestion('')
    setNewAnswer('')
  }

  // Delete an FAQ
  const deleteFAQ = (id: string) => {
    setFaqs(faqs.filter((faq) => faq.id !== id))
  }

  // Cancel editing
  const cancelEdit = () => {
    setEditingFaq(null)
    setNewQuestion('')
    setNewAnswer('')
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Frequently Asked Questions
      </h1>

      <FaqsList faqs={faqs} toggleFAQ={toggleFAQ} startEdit={startEdit} deleteFAQ={deleteFAQ} />

      <FaqsForm
        editingFaq={editingFaq}
        newQuestion={newQuestion}
        setNewQuestion={setNewQuestion}
        setNewAnswer={setNewAnswer}
        newAnswer={newAnswer}
        cancelEdit={cancelEdit}
        updateFAQ={updateFAQ}
        addFAQ={addFAQ}
      />
    </div>
  )
}
