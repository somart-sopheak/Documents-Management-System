// 'use client'

// import { icon } from '@/components/Icon'
// import {
//   CodeQuestion,
//   MultipleChoiceQuestion,
//   QuestionType,
//   TrueFalseQuestion,
// } from '@/utils/QuestionType'
// import { useState } from 'react'

// export default function QuizCreationModals() {
//   const [activeModal, setActiveModal] = useState<QuestionType | null>(null)
//   const [mcqOptions, setMcqOptions] = useState<string[]>(['', '', '', ''])
//   const [questionText, setQuestionText] = useState('')
//   const [codeSnippet, setCodeSnippet] = useState('')
//   const [correctAnswer, setCorrectAnswer] = useState('')
//   const [language, setLanguage] = useState<'javascript' | 'python' | 'java'>('javascript')

//   const openModal = (type: QuestionType) => setActiveModal(type)
//   const closeModal = () => {
//     setActiveModal(null)
//     resetForm()
//   }

//   const resetForm = () => {
//     setQuestionText('')
//     setCodeSnippet('')
//     setCorrectAnswer('')
//     setMcqOptions(['', '', '', ''])
//     setLanguage('javascript')
//   }

//   const addMcqOption = () => {
//     setMcqOptions([...mcqOptions, ''])
//   }

//   const updateMcqOption = (index: number, value: string) => {
//     const newOptions = [...mcqOptions]
//     newOptions[index] = value
//     setMcqOptions(newOptions)
//   }

//   const handleCreateQuestion = () => {
//     if (!activeModal) return

//     let newQuestion: MultipleChoiceQuestion | TrueFalseQuestion | CodeQuestion

//     switch (activeModal) {
//       case 'multiple_choice':
//         newQuestion = {
//           id: crypto.randomUUID(),
//           type: 'multiple_choice',
//           question: questionText,
//           options: mcqOptions.filter((opt) => opt.trim() !== ''),
//           correctAnswer: correctAnswer,
//         }
//         break
//       case 'true_false':
//         newQuestion = {
//           id: crypto.randomUUID(),
//           type: 'true_false',
//           question: questionText,
//           correctAnswer: correctAnswer === 'true',
//         }
//         break
//       case 'code':
//         newQuestion = {
//           id: crypto.randomUUID(),
//           type: 'code',
//           question: questionText,
//           language: language,
//           correctAnswer: correctAnswer,
//         }
//         break
//       default:
//         return
//     }

//     console.log('Created question:', newQuestion)
//     // Here you would typically send the question to an API or parent component
//     closeModal()
//   }

//   interface ModalProps {
//     children: React.ReactNode
//     isOpen: boolean
//     onClose: () => void
//   }

//   const Modal = ({ children, isOpen, onClose }: ModalProps) => {
//     if (!isOpen) return null

//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
//           {children}
//         </div>
//       </div>
//     )
//   }

//   const MCQModal = () => (
//     <Modal isOpen={activeModal === 'multiple_choice'} onClose={closeModal}>
//       <div className="p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">Create Multiple Choice Question</h2>
//           <button
//             onClick={closeModal}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <icon.closeSign />
//           </button>
//         </div>

//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
//             <textarea
//               value={questionText}
//               onChange={(e) => setQuestionText(e.target.value)}
//               placeholder="Enter question here"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Code Snippet (Optional)
//             </label>
//             <textarea
//               value={codeSnippet}
//               onChange={(e) => setCodeSnippet(e.target.value)}
//               placeholder="Paste code snippet here (optional)"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
//             />
//           </div>

//           <div className="space-y-4">
//             {mcqOptions.map((option, index) => (
//               <div key={index}>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Option {String.fromCharCode(65 + index)}
//                 </label>
//                 <input
//                   type="text"
//                   value={option}
//                   onChange={(e) => updateMcqOption(index, e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//               </div>
//             ))}

//             <button
//               onClick={addMcqOption}
//               className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//             >
//               <icon.plusSign />
//               Add Option
//             </button>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
//             <select
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="">Choose correct answer</option>
//               {mcqOptions.map(
//                 (opt, index) =>
//                   opt.trim() !== '' && (
//                     <option key={index} value={String.fromCharCode(65 + index)}>
//                       Option {String.fromCharCode(65 + index)}
//                     </option>
//                   )
//               )}
//             </select>
//           </div>
//         </div>

//         <div className="flex justify-end gap-3 mt-8">
//           <button
//             onClick={closeModal}
//             className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleCreateQuestion}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             Create Question
//           </button>
//         </div>
//       </div>
//     </Modal>
//   )

//   const TrueFalseModal = () => (
//     <Modal isOpen={activeModal === 'true_false'} onClose={closeModal}>
//       <div className="p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">Create True/False Question</h2>
//           <button
//             onClick={closeModal}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <icon.closeSign />
//           </button>
//         </div>

//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
//             <textarea
//               value={questionText}
//               onChange={(e) => setQuestionText(e.target.value)}
//               placeholder="Enter question here"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Code Snippet (Optional)
//             </label>
//             <textarea
//               value={codeSnippet}
//               onChange={(e) => setCodeSnippet(e.target.value)}
//               placeholder="Paste code snippet here (optional)"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
//             <select
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="">Choose correct answer</option>
//               <option value="true">True</option>
//               <option value="false">False</option>
//             </select>
//           </div>
//         </div>

//         <div className="flex justify-end gap-3 mt-8">
//           <button
//             onClick={closeModal}
//             className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleCreateQuestion}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             Create Question
//           </button>
//         </div>
//       </div>
//     </Modal>
//   )

//   const CodeInterpretationModal = () => (
//     <Modal isOpen={activeModal === 'code'} onClose={closeModal}>
//       <div className="p-6">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">Create Code Interpretation Question</h2>
//           <button
//             onClick={closeModal}
//             className="text-gray-400 hover:text-gray-600 transition-colors"
//           >
//             <icon.closeSign />
//           </button>
//         </div>

//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
//             <textarea
//               value={questionText}
//               onChange={(e) => setQuestionText(e.target.value)}
//               placeholder="Enter question here"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-20"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Code Snippet (Optional)
//             </label>
//             <textarea
//               value={codeSnippet}
//               onChange={(e) => setCodeSnippet(e.target.value)}
//               placeholder="Paste code snippet here (optional)"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none h-32"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
//             <select
//               value={language}
//               onChange={(e) => setLanguage(e.target.value as 'javascript' | 'python' | 'java')}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="javascript">JavaScript</option>
//               <option value="python">Python</option>
//               <option value="java">Java</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Expected Answer</label>
//             <textarea
//               value={correctAnswer}
//               onChange={(e) => setCorrectAnswer(e.target.value)}
//               placeholder="Enter expected answer here"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24"
//             />
//           </div>
//         </div>

//         <div className="flex justify-end gap-3 mt-8">
//           <button
//             onClick={closeModal}
//             className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleCreateQuestion}
//             className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//           >
//             Create Question
//           </button>
//         </div>
//       </div>
//     </Modal>
//   )

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-900 mb-8">Quiz Creation Dashboard</h1>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <button
//             onClick={() => openModal('multiple_choice')}
//             className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-blue-200"
//           >
//             <div className="text-center">
//               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl font-bold text-blue-600">MCQ</span>
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">Multiple Choice</h3>
//               <p className="text-gray-600 text-sm">Create questions with multiple answer options</p>
//             </div>
//           </button>

//           <button
//             onClick={() => openModal('true_false')}
//             className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-green-200"
//           >
//             <div className="text-center">
//               <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl font-bold text-green-600">T/F</span>
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">True/False</h3>
//               <p className="text-gray-600 text-sm">Create simple true or false questions</p>
//             </div>
//           </button>

//           <button
//             onClick={() => openModal('code')}
//             className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-transparent hover:border-purple-200"
//           >
//             <div className="text-center">
//               <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-2xl font-bold text-purple-600">&lt;/&gt;</span>
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">Code Interpretation</h3>
//               <p className="text-gray-600 text-sm">Create code analysis questions</p>
//             </div>
//           </button>
//         </div>
//       </div>

//       <MCQModal />
//       <TrueFalseModal />
//       <CodeInterpretationModal />
//     </div>
//   )
// }
