// // components/moduleManagement/admin/createModule.tsx
// 'use client'

// import { availableTags } from '@/data/SampleData'
// import { Course, QuizQuestion } from '@/utils/ModuleType'
// import { getTagClass } from '@/utils/TagUtils'
// import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor } from '@dnd-kit/core'
// import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
// import React, { useState } from 'react'
// import { createPortal } from 'react-dom'
// import { CodeModal, MCQModal, TrueFalseModal } from '../CreateQuestionModal'
// import { CustomDropdown } from '../CustomDropdown'
// import { icon } from '../Icon'
// import SortableQuizCard from '../SortableQuizCard'

// type ModalProps = {
//   isOpen: boolean
//   onClose: () => void
//   onSubmit: (course: Course) => void
//   editData?: Course | null
// }

// export default function CreateCourseModal({
//   isOpen,
//   onClose,
//   onSubmit,
//   editData = null,
// }: ModalProps) {
//   const [formData, setFormData] = useState<Course>(
//     editData || {
//       id: 0,
//       title: '',
//       category: '',
//       create_date: '',
//       description: '',
//       last_modify: '',
//       learning_path: '',
//       status: '',
//       tags: [],
//       quiz: [],
//     }
//   )

//   // const [title, setTitle] = useState('')
//   // const [category, setCategory] = useState('')
//   // const [status, setStatus] = useState('')
//   // const [tags, setTags] = useState<string[]>([])
//   // const [selectedFile, setSelectedFile] = useState<File | null>(null)
//   // const [description, setDescription] = useState('')
//   // const [quiz, setQuiz] = useState<QuizQuestion[]>([])
//   // const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)
//   // const [isChoiceModalOpen, setIsChoiceModalOpen] = useState(false)
//   // const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false)
//   // const [questionType, setQuestionType] = useState<'mcq' | 'true-false' | 'code' | null>(null)

//   const pointerSensor = useSensor(PointerSensor)
//   const keyboardSensor = useSensor(KeyboardSensor)
//   const sensors = [pointerSensor, keyboardSensor]

//   // MCQ States
//   const [questionText, setQuestionText] = useState('')
//   const [codeSnippet, setCodeSnippet] = useState('')
//   const [mcqOptions, setMcqOptions] = useState<string[]>(['', '', '', ''])
//   const [correctAnswer, setCorrectAnswer] = useState('')

//   // Add new option
//   const addMcqOption = () => {
//     setMcqOptions((prev) => [...prev, ''])
//   }

//   // Update specific option
//   const updateMcqOption = (index: number, value: string) => {
//     const updated = [...mcqOptions]
//     updated[index] = value
//     setMcqOptions(updated)
//   }

//   function createQuizQuestion(
//     questionType: 'mcq' | 'true-false' | 'code',
//     questionText: string,
//     codeSnippet: string,
//     mcqOptions: string[],
//     correctAnswer: string
//   ): QuizQuestion {
//     const base = {
//       id: Date.now().toString(),
//       question: questionText,
//       codeSnippet: codeSnippet || undefined,
//     }

//     if (questionType === 'mcq') {
//       return {
//         ...base,
//         type: 'mcq' as const,
//         options: mcqOptions.filter((opt) => opt.trim() !== ''),
//         correctAnswer,
//       }
//     } else if (questionType === 'true-false') {
//       return {
//         ...base,
//         type: 'true-false' as const,
//         correctAnswer: correctAnswer as 'true' | 'false',
//       }
//     } else {
//       return {
//         ...base,
//         type: 'code-question' as const,
//         correctAnswer,
//       }
//     }
//   }
//   const resetForm = () => {
//     setQuestionText('')
//     setCodeSnippet('')
//     setMcqOptions(['', '', '', ''])
//     setCorrectAnswer('')
//   }

//   // Create question handler
//   const handleCreateQuestion = () => {
//     if (!questionText.trim()) {
//       alert('Please enter a question.')
//       return
//     }

//     if (!questionType) {
//       alert('Please select a question type.')
//       return
//     }

//     const newQuestion = createQuizQuestion(
//       questionType,
//       questionText,
//       codeSnippet,
//       mcqOptions,
//       correctAnswer
//     )

//     setQuiz((prev) => [...prev, newQuestion])

//     // Reset form
//     resetForm()
//     setIsQuestionModalOpen(false)
//   }

//   if (!isOpen) return null

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     onSubmit({
//       title,
//       category,
//       status,
//       tags,
//       file: selectedFile,
//       description,
//       quiz,
//     })
//     // Reset form
//     setTitle('')
//     setCategory('')
//     setStatus('')
//     setTags([])
//     setSelectedFile(null)
//     setDescription('')
//     setQuiz([])
//     onClose()
//   }

//   const toggleTag = (tag: string) => {
//     if (tags.includes(tag)) {
//       setTags(tags.filter((t) => t !== tag))
//     } else {
//       setTags([...tags, tag])
//     }
//   }

//   const handleModalClose = () => {
//     // Reset the quiz and all other form states
//     setQuiz([])
//     setTitle('')
//     setCategory('')
//     setStatus('')
//     setTags([])
//     setSelectedFile(null)
//     setDescription('')
//     resetForm()

//     // Close the modal
//     onClose()
//   }

//   return createPortal(
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
//       onClick={handleModalClose}
//     >
//       <div
//         className="relative bg-white rounded-lg shadow-lg w-[1200px] p-6 max-h-[90vh] overflow-y-auto custom-scrollbar"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {titleModal && <h2 className="text-xl font-semibold mb-6 text-gray-800">{titleModal}</h2>}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="flex space-x-6">
//             <div className="w-[60%] space-y-6">
//               <div>
//                 <label
//                   htmlFor="document-name"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Module Title
//                 </label>
//                 <input
//                   type="text"
//                   id="document-name"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Category and Status */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {/* Category */}
//                 <CustomDropdown
//                   label="Category"
//                   options={['frontend', 'backend', 'mobile', 'devops']}
//                   selectedValue={category}
//                   onChange={(value) => setCategory(value)}
//                 />

//                 {/* Status */}
//                 <CustomDropdown
//                   label="Status"
//                   options={['active', 'inactive']}
//                   selectedValue={status}
//                   onChange={(value) => setStatus(value)}
//                 />
//               </div>

//               {/* Tags Dropdown */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
//                 <div className="relative">
//                   <button
//                     type="button"
//                     className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center ${
//                       tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
//                     }`}
//                     onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
//                   >
//                     <div className="flex flex-wrap gap-1 items-center min-h-[1.5rem]">
//                       {tags.length > 0 ? (
//                         tags.map((tag, index) => {
//                           const tagClass = getTagClass(tag)
//                           return (
//                             <span
//                               key={index}
//                               className={`tag-badge ${tagClass} text-xs px-2 py-1 rounded-full`}
//                             >
//                               {tag}
//                             </span>
//                           )
//                         })
//                       ) : (
//                         <span>Select tags</span>
//                       )}
//                     </div>
//                     <svg
//                       className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
//                         isTagDropdownOpen ? 'rotate-180' : ''
//                       }`}
//                       xmlns="http://www.w3.org/2000/svg"
//                       viewBox="0 0 20 20"
//                       fill="currentColor"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                   </button>

//                   {isTagDropdownOpen && (
//                     <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 ring-1 ring-black ring-opacity-5 max-h-60 overflow-auto">
//                       {tags.length > 0 && (
//                         <div className="pl-4 pt-2 pb-1">
//                           <button
//                             type="button"
//                             onClick={() => setTags([])}
//                             className="text-sm text-red-600 hover:text-red-800"
//                           >
//                             Clear All
//                           </button>
//                         </div>
//                       )}
//                       {availableTags.map((tag) => (
//                         <div
//                           key={tag}
//                           className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
//                         >
//                           <input
//                             type="checkbox"
//                             id={`tag-${tag}`}
//                             checked={tags.includes(tag)}
//                             onChange={() => toggleTag(tag)}
//                             className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-2"
//                           />
//                           <label htmlFor={`tag-${tag}`} className="capitalize text-gray-800">
//                             {tag}
//                           </label>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Description */}
//               <div>
//                 <label
//                   htmlFor="description"
//                   className="block text-sm font-medium text-gray-700 mb-1"
//                 >
//                   Description
//                 </label>
//                 <textarea
//                   id="description"
//                   rows={3}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder:text-gray-400"
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   placeholder="Enter description for the document..."
//                 />
//               </div>

//               {/* File Upload */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Document File
//                 </label>
//                 <div className="mt-1 border-2 border-gray-300 border-dashed rounded-md pl-2">
//                   <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
//                     {/* File Info Section */}
//                     <div className="flex items-center flex-1 min-w-0">
//                       {selectedFile ? (
//                         <>
//                           {/* File Icon */}
//                           <div className="p-2 text-black text-2xl">
//                             {(() => {
//                               const ext = selectedFile.name.split('.').pop()?.toLowerCase()
//                               switch (ext) {
//                                 case 'pdf':
//                                   return <icon.pdfFile />
//                                 case 'doc':
//                                   return <icon.docFile />
//                                 case 'docx':
//                                   return <icon.docxFile />
//                                 case 'ppt':
//                                   return <icon.pptFile />
//                                 case 'pptx':
//                                   return <icon.pptxFile />
//                                 case 'txt':
//                                   return <icon.txtFile />
//                                 default:
//                                   return <icon.unknownFile />
//                               }
//                             })()}
//                           </div>
//                           {/* File Name */}
//                           <div className="text-sm text-gray-800 truncate">
//                             <span className="font-medium">{selectedFile.name}</span>
//                           </div>
//                         </>
//                       ) : (
//                         <span className="text-gray-400 text-sm">No file chosen</span>
//                       )}
//                     </div>
//                     {/* Upload Button */}
//                     <div className="shrink-0">
//                       <label
//                         htmlFor="file-upload"
//                         className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                       >
//                         {selectedFile ? 'Change File' : 'Choose File'}
//                       </label>
//                       <input
//                         id="file-upload"
//                         name="file-upload"
//                         type="file"
//                         accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
//                         className="sr-only"
//                         onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Vertical Divider */}
//             <div className="w-px bg-gray-300"></div>

//             {/* Right Side - Quiz (1) */}
//             <div className="w-[40%] space-y-6">
//               {/* Quiz Section */}
//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-medium text-gray-700">Quiz</label>
//                   <button
//                     type="button"
//                     className="bg-green-500 p-2 rounded text-white"
//                     onClick={() => setIsChoiceModalOpen(true)}
//                   >
//                     <icon.plusSign />
//                   </button>
//                 </div>
//                 <div className="bg-gray-300 w-full h-[1px]"></div>
//                 {quiz.length > 0 && (
//                   <DndContext
//                     sensors={sensors}
//                     collisionDetection={closestCenter}
//                     onDragEnd={(event) => {
//                       const { active, over } = event
//                       if (over && active.id !== over.id) {
//                         const oldIndex = quiz.findIndex((q) => q.id === active.id)
//                         const newIndex = quiz.findIndex((q) => q.id === over.id)
//                         const reorderedQuiz = arrayMove(quiz, oldIndex, newIndex)
//                         setQuiz(reorderedQuiz)
//                       }
//                     }}
//                   >
//                     <SortableContext
//                       items={quiz.map((q) => q.id)}
//                       strategy={verticalListSortingStrategy}
//                     >
//                       <div className="mt-4 space-y-2">
//                         {quiz.map((q, index) => (
//                           <SortableQuizCard
//                             key={q.id}
//                             question={q}
//                             index={index}
//                             quiz={quiz}
//                             setQuiz={setQuiz}
//                             setIsQuestionModalOpen={setIsQuestionModalOpen}
//                             setQuestionType={setQuestionType}
//                             setQuestionText={setQuestionText}
//                             setCodeSnippet={setCodeSnippet}
//                             setCorrectAnswer={setCorrectAnswer}
//                             setMcqOptions={setMcqOptions}
//                           />
//                         ))}
//                       </div>
//                     </SortableContext>
//                   </DndContext>
//                 )}

//                 {/* Modal for question type selection */}
//                 {isChoiceModalOpen && (
//                   <div className="absolute right-5 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                     <div className="p-2">
//                       <h3 className="text-sm font-medium text-gray-700 mb-2 text-center">
//                         Select Question Type
//                       </h3>
//                       <div className="bg-gray-300 w-full h-[1px]"></div>
//                       <div className="space-y-1">
//                         <button
//                           className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
//                           onClick={() => {
//                             setQuestionType('mcq')
//                             setIsQuestionModalOpen(true)
//                             setIsChoiceModalOpen(false)
//                           }}
//                         >
//                           Multiple Choice
//                         </button>
//                         <button
//                           className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
//                           onClick={() => {
//                             setQuestionType('true-false')
//                             setIsQuestionModalOpen(true)
//                             setIsChoiceModalOpen(false)
//                           }}
//                         >
//                           True/False
//                         </button>
//                         <button
//                           className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
//                           onClick={() => {
//                             setQuestionType('code')
//                             setIsQuestionModalOpen(true)
//                             setIsChoiceModalOpen(false)
//                           }}
//                         >
//                           Code Interpretation
//                         </button>
//                       </div>
//                     </div>
//                     <div className="border-t border-gray-200 px-2 py-1">
//                       <button
//                         className="w-full text-left px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 rounded"
//                         onClick={() => setIsChoiceModalOpen(false)}
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Submit and Cancel Buttons */}
//           <div className="flex justify-end gap-3 pt-6">
//             <button
//               type="button"
//               onClick={handleModalClose}
//               className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
//               disabled={!title || !selectedFile || !category}
//             >
//               Upload Document
//             </button>
//           </div>

//           {/* Modals for Questions */}
//           {isQuestionModalOpen && questionType === 'mcq' && (
//             <MCQModal
//               isOpen
//               onClose={() => {
//                 setIsQuestionModalOpen(false)
//                 resetForm()
//               }}
//               questionText={questionText}
//               setQuestionText={setQuestionText}
//               codeSnippet={codeSnippet}
//               setCodeSnippet={setCodeSnippet}
//               mcqOptions={mcqOptions}
//               addMcqOption={addMcqOption}
//               updateMcqOption={updateMcqOption}
//               correctAnswer={correctAnswer}
//               setCorrectAnswer={setCorrectAnswer}
//               onCreate={handleCreateQuestion}
//             />
//           )}

//           {isQuestionModalOpen && questionType === 'true-false' && (
//             <TrueFalseModal
//               isOpen
//               onClose={() => {
//                 setIsQuestionModalOpen(false)
//                 resetForm()
//               }}
//               questionText={questionText}
//               setQuestionText={setQuestionText}
//               codeSnippet={codeSnippet}
//               setCodeSnippet={setCodeSnippet}
//               correctAnswer={correctAnswer}
//               setCorrectAnswer={setCorrectAnswer}
//               onCreate={handleCreateQuestion}
//             />
//           )}

//           {isQuestionModalOpen && questionType === 'code' && (
//             <CodeModal
//               isOpen
//               onClose={() => {
//                 setIsQuestionModalOpen(false)
//                 resetForm()
//               }}
//               questionText={questionText}
//               setQuestionText={setQuestionText}
//               codeSnippet={codeSnippet}
//               setCodeSnippet={setCodeSnippet}
//               language="javascript"
//               setLanguage={(lang) => console.log('Language changed:', lang)}
//               correctAnswer={correctAnswer}
//               setCorrectAnswer={setCorrectAnswer}
//               onCreate={handleCreateQuestion}
//             />
//           )}
//         </form>
//       </div>
//     </div>,
//     document.body
//   )
// }

// // // components/moduleManagement/admin/CreateModuleModal.tsx
// // 'use client'

// // import React, { useState } from 'react'
// // import { availableTags } from '@/data/SampleData'
// // import { getTagClass } from '@/utils/TagUtils'
// // import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor } from '@dnd-kit/core'
// // import {
// //   arrayMove,
// //   SortableContext,
// //   verticalListSortingStrategy,
// // } from '@dnd-kit/sortable'
// // import { QuizQuestion } from '@/utils/ModuleType'
// // import { CustomDropdown } from '../CustomDropdown'
// // import { icon } from '../Icon'
// // import SortableQuizCard from '../SortableQuizCard'
// // import { CodeModal, MCQModal, TrueFalseModal } from '../CreateQuestionModal'

// // // Types
// // export type Module = {
// //   id: number
// //   name: string
// //   category: string
// //   status: number
// //   create_date: string
// //   file: string
// //   tag: string[]
// //   learning_path: number[]
// //   description: string
// //   last_modify: string
// //   quiz: QuizQuestion[]
// // }

// // type ModalProps = {
// //   isOpen: boolean
// //   onClose: () => void
// //   onSubmit: (module: {
// //     id?: number
// //     title: string
// //     category: string
// //     status: number
// //     tags: string[]
// //     file: string
// //     description: string
// //     quiz: QuizQuestion[]
// //   }) => void
// //   initialData?: Module | null
// // }

// // export default function CreateModuleModal({ isOpen, onClose, onSubmit, initialData }: ModalProps) {
// //   const [title, setTitle] = useState(initialData?.name || '')
// //   const [category, setCategory] = useState(initialData?.category || '')
// //   const [status, setStatus] = useState(initialData?.status || 1)
// //   const [tags, setTags] = useState<string[]>(initialData?.tag || [])
// //   const [file, setFile] = useState(initialData?.file || '')
// //   const [description, setDescription] = useState(initialData?.description || '')
// //   const [quiz, setQuiz] = useState<QuizQuestion[]>(initialData?.quiz || [])

// //   const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)
// //   const [isChoiceModalOpen, setIsChoiceModalOpen] = useState(false)
// //   const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false)
// //   const [questionType, setQuestionType] = useState<'mcq' | 'true-false' | 'code' | null>(null)

// //   const [questionText, setQuestionText] = useState('')
// //   const [codeSnippet, setCodeSnippet] = useState('')
// //   const [mcqOptions, setMcqOptions] = useState<string[]>(['', '', '', ''])
// //   const [correctAnswer, setCorrectAnswer] = useState('')

// //   const pointerSensor = useSensor(PointerSensor)
// //   const keyboardSensor = useSensor(KeyboardSensor)
// //   const sensors = [pointerSensor, keyboardSensor]

// //   const addMcqOption = () => setMcqOptions((prev) => [...prev, ''])

// //   const updateMcqOption = (index: number, value: string) => {
// //     const updated = [...mcqOptions]
// //     updated[index] = value
// //     setMcqOptions(updated)
// //   }

// //   function createQuizQuestion(
// //     questionType: 'mcq' | 'true-false' | 'code',
// //     questionText: string,
// //     codeSnippet: string,
// //     mcqOptions: string[],
// //     correctAnswer: string
// //   ): QuizQuestion {
// //     const base = {
// //       id: Date.now().toString(),
// //       question: questionText,
// //       codeSnippet: codeSnippet || undefined,
// //     }
// //     if (questionType === 'mcq') {
// //       return {
// //         ...base,
// //         type: 'mcq',
// //         options: mcqOptions.filter((opt) => opt.trim() !== ''),
// //         correctAnswer,
// //       }
// //     } else if (questionType === 'true-false') {
// //       return {
// //         ...base,
// //         type: 'true-false',
// //         correctAnswer: correctAnswer as 'true' | 'false',
// //       }
// //     } else {
// //       return {
// //         ...base,
// //         type: 'code',
// //         codeSnippet,
// //         language: 'javascript',
// //         correctAnswer,
// //       }
// //     }
// //   }

// //   const handleCreateQuestion = () => {
// //     if (!questionText.trim()) {
// //       alert('Please enter a question.')
// //       return
// //     }
// //     if (!questionType) {
// //       alert('Please select a question type.')
// //       return
// //     }
// //     const newQuestion = createQuizQuestion(
// //       questionType,
// //       questionText,
// //       codeSnippet,
// //       mcqOptions,
// //       correctAnswer
// //     )
// //     setQuiz((prev) => [...prev, newQuestion])
// //     setQuestionText('')
// //     setCodeSnippet('')
// //     setMcqOptions(['', '', '', ''])
// //     setCorrectAnswer('')
// //     setIsQuestionModalOpen(false)
// //   }

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault()
// //     onSubmit({
// //       id: initialData?.id,
// //       title,
// //       category,
// //       status,
// //       tags,
// //       file,
// //       description,
// //       quiz,
// //     })
// //     onClose()
// //   }

// //   const toggleTag = (tag: string) => {
// //     if (tags.includes(tag)) {
// //       setTags(tags.filter((t) => t !== tag))
// //     } else {
// //       setTags([...tags, tag])
// //     }
// //   }

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
// //       <div
// //         className="bg-white rounded-lg shadow-lg w-[1200px] p-6 max-h-[90vh] overflow-y-auto"
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         <h2 className="text-xl font-semibold mb-6">{initialData ? 'Edit Module' : 'Create Module'}</h2>
// //         <form onSubmit={handleSubmit} className="space-y-6">
// //           {/* Form Fields Here... */}

// //           {/* Title */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Module Title</label>
// //             <input
// //               type="text"
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500"
// //               value={title}
// //               onChange={(e) => setTitle(e.target.value)}
// //               required
// //             />
// //           </div>

// //           {/* Category and Status */}
// //           <div className="grid grid-cols-2 gap-4">
// //             <CustomDropdown
// //               label="Category"
// //               options={['frontend', 'backend', 'mobile', 'devops']}
// //               selectedValue={category}
// //               onChange={setCategory}
// //             />
// //             <CustomDropdown
// //               label="Status"
// //               options={['active', 'inactive', 'archived']}
// //               selectedValue={status === 1 ? 'active' : status === 2 ? 'inactive' : 'archived'}
// //               onChange={(val) =>
// //                 setStatus(val === 'active' ? 1 : val === 'inactive' ? 2 : 3)
// //               }
// //             />
// //           </div>

// //           {/* Tags */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
// //             <div className="relative">
// //               <button
// //                 type="button"
// //                 className={`w-full px-3 py-2 border border-gray-300 rounded-md text-left ${
// //                   tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
// //                 }`}
// //                 onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
// //               >
// //                 {tags.length > 0 ? (
// //                   <div className="flex flex-wrap gap-1">
// //                     {tags.map((tag, idx) => (
// //                       <span
// //                         key={idx}
// //                         className={`${getTagClass(tag)} text-xs px-2 py-1 rounded-full`}
// //                       >
// //                         {tag}
// //                       </span>
// //                     ))}
// //                   </div>
// //                 ) : (
// //                   'Select tags'
// //                 )}
// //               </button>
// //               {isTagDropdownOpen && (
// //                 <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 max-h-60 overflow-auto">
// //                   {availableTags.map((tag) => (
// //                     <div
// //                       key={tag}
// //                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
// //                     >
// //                       <input
// //                         type="checkbox"
// //                         checked={tags.includes(tag)}
// //                         onChange={() => toggleTag(tag)}
// //                         className="mr-2"
// //                       />
// //                       <label>{tag}</label>
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* File Input */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">DMX File</label>
// //             <input
// //               type="text"
// //               value={file}
// //               onChange={(e) => setFile(e.target.value)}
// //               placeholder="Enter DMX file name"
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md"
// //             />
// //           </div>

// //           {/* Description */}
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
// //             <textarea
// //               rows={3}
// //               value={description}
// //               onChange={(e) => setDescription(e.target.value)}
// //               className="w-full px-3 py-2 border border-gray-300 rounded-md"
// //             />
// //           </div>

// //           {/* Quiz Section */}
// //           <div>
// //             <div className="flex justify-between items-center mb-2">
// //               <label className="block text-sm font-medium text-gray-700">Quiz</label>
// //               <button
// //                 type="button"
// //                 className="bg-green-500 p-2 rounded text-white"
// //                 onClick={() => setIsChoiceModalOpen(true)}
// //               >
// //                 <icon.plusSign />
// //               </button>
// //             </div>
// //             <div className="bg-gray-300 w-full h-[1px]"></div>
// //             {quiz.length > 0 && (
// //               <DndContext sensors={sensors} collisionDetection={closestCenter}>
// //                 <SortableContext items={quiz.map((q) => q.id)} strategy={verticalListSortingStrategy}>
// //                   <div className="mt-4 space-y-2">
// //                     {quiz.map((q, index) => (
// //                       <SortableQuizCard
// //                         key={q.id}
// //                         question={q}
// //                         index={index}
// //                         quiz={quiz}
// //                         setQuiz={setQuiz}
// //                         setIsQuestionModalOpen={setIsQuestionModalOpen}
// //                         setQuestionType={setQuestionType}
// //                         setQuestionText={setQuestionText}
// //                         setCodeSnippet={setCodeSnippet}
// //                         setCorrectAnswer={setCorrectAnswer}
// //                         setMcqOptions={setMcqOptions}
// //                       />
// //                     ))}
// //                   </div>
// //                 </SortableContext>
// //               </DndContext>
// //             )}
// //           </div>

// //           {/* Modals */}
// //           {isChoiceModalOpen && (
// //             <div className="absolute right-5 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
// //               <div className="p-2">
// //                 <h3 className="text-sm font-medium text-gray-700 mb-2 text-center">
// //                   Select Question Type
// //                 </h3>
// //                 <div className="bg-gray-300 w-full h-[1px]"></div>
// //                 <button
// //                   className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
// //                   onClick={() => {
// //                     setQuestionType('mcq')
// //                     setIsQuestionModalOpen(true)
// //                     setIsChoiceModalOpen(false)
// //                   }}
// //                 >
// //                   Multiple Choice
// //                 </button>
// //                 <button
// //                   className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
// //                   onClick={() => {
// //                     setQuestionType('true-false')
// //                     setIsQuestionModalOpen(true)
// //                     setIsChoiceModalOpen(false)
// //                   }}
// //                 >
// //                   True/False
// //                 </button>
// //                 <button
// //                   className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
// //                   onClick={() => {
// //                     setQuestionType('code')
// //                     setIsQuestionModalOpen(true)
// //                     setIsChoiceModalOpen(false)
// //                   }}
// //                 >
// //                   Code Interpretation
// //                 </button>
// //               </div>
// //             </div>
// //           )}

// //           {/* Modals for Questions */}
// //           {isQuestionModalOpen && questionType === 'mcq' && (
// //             <MCQModal
// //               isOpen
// //               onClose={() => setIsQuestionModalOpen(false)}
// //               questionText={questionText}
// //               setQuestionText={setQuestionText}
// //               codeSnippet={codeSnippet}
// //               setCodeSnippet={setCodeSnippet}
// //               mcqOptions={mcqOptions}
// //               addMcqOption={addMcqOption}
// //               updateMcqOption={updateMcqOption}
// //               correctAnswer={correctAnswer}
// //               setCorrectAnswer={setCorrectAnswer}
// //               onCreate={handleCreateQuestion}
// //             />
// //           )}
// //           {isQuestionModalOpen && questionType === 'true-false' && (
// //             <TrueFalseModal
// //               isOpen
// //               onClose={() => setIsQuestionModalOpen(false)}
// //               questionText={questionText}
// //               setQuestionText={setQuestionText}
// //               codeSnippet={codeSnippet}
// //               setCodeSnippet={setCodeSnippet}
// //               correctAnswer={correctAnswer}
// //               setCorrectAnswer={setCorrectAnswer}
// //               onCreate={handleCreateQuestion}
// //             />
// //           )}
// //           {isQuestionModalOpen && questionType === 'code' && (
// //             <CodeModal
// //               isOpen
// //               onClose={() => setIsQuestionModalOpen(false)}
// //               questionText={questionText}
// //               setQuestionText={setQuestionText}
// //               codeSnippet={codeSnippet}
// //               setCodeSnippet={setCodeSnippet}
// //               language="javascript"
// //               setLanguage={() => {}}
// //               correctAnswer={correctAnswer}
// //               setCorrectAnswer={setCorrectAnswer}
// //               onCreate={handleCreateQuestion}
// //             />
// //           )}

// //           {/* Buttons */}
// //           <div className="flex justify-end gap-3 pt-6">
// //             <button
// //               type="button"
// //               onClick={onClose}
// //               className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
// //             >
// //               Cancel
// //             </button>
// //             <button
// //               type="submit"
// //               className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
// //             >
// //               Save Module
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   )
// // }
'use client'

import { availableTags } from '@/data/SampleData'
import { Course, QuizQuestion } from '@/utils/ModuleType'
import { getTagClass } from '@/utils/TagUtils'
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor } from '@dnd-kit/core'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { CodeModal, MCQModal, TrueFalseModal } from '../CreateQuestionModal'
import { CustomDropdown } from '../CustomDropdown'
import { icon } from '../Icon'
import SortableQuizCard from '../SortableQuizCard'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (course: Course) => void
  editData?: Course | null
}

export default function CreateCourseModal({
  isOpen,
  onClose,
  onSubmit,
  editData = null,
}: ModalProps) {
  const [formData, setFormData] = useState<Course>(
    editData || {
      id: 0,
      title: '',
      category: '',
      file: '',
      create_date: new Date().toISOString(),
      description: '',
      last_modify: new Date().toISOString(),
      learning_path: [],
      status: '',
      tags: [],
      quiz: [],
    }
  )

  const [questionText, setQuestionText] = useState('')
  const [codeSnippet, setCodeSnippet] = useState('')
  const [mcqOptions, setMcqOptions] = useState<string[]>(['', '', '', ''])
  const [correctAnswer, setCorrectAnswer] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)
  const [isChoiceModalOpen, setIsChoiceModalOpen] = useState(false)
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false)
  const [questionType, setQuestionType] = useState<'mcq' | 'true_false' | 'code_question' | null>(
    null
  )

  const pointerSensor = useSensor(PointerSensor)
  const keyboardSensor = useSensor(KeyboardSensor)
  const sensors = [pointerSensor, keyboardSensor]

  const addMcqOption = () => {
    setMcqOptions((prev) => [...prev, ''])
  }

  const updateMcqOption = (index: number, value: string) => {
    const updated = [...mcqOptions]
    updated[index] = value
    setMcqOptions(updated)
  }

  const createQuizQuestion = (
    type: 'mcq' | 'true_false' | 'code_question',
    text: string,
    snippet: string, // Now required
    options: string[],
    answer: string,
    lang?: string // Optional language parameter
  ): QuizQuestion => {
    const base = {
      id: Date.now().toString(),
      question: text,
    }

    if (type === 'mcq') {
      return {
        ...base,
        type: 'mcq',
        codeSnippet: snippet || undefined, // Optional for MCQ
        options: options.filter((opt) => opt.trim() !== ''),
        correctAnswer: answer,
      }
    } else if (type === 'true_false') {
      return {
        ...base,
        type: 'true_false',
        codeSnippet: snippet || undefined,
        correctAnswer: answer.toLowerCase() === 'true', // Convert to boolean
      }
    } else {
      return {
        ...base,
        type: 'code_question',
        codeSnippet: snippet, // Required for code questions
        language: lang || 'javascript', // Default to 'javascript' if not provided
        correctAnswer: answer,
      }
    }
  }

  const resetForm = () => {
    setQuestionText('')
    setCodeSnippet('')
    setMcqOptions(['', '', '', ''])
    setCorrectAnswer('')
    setLanguage('javascript')
  }

  const handleCreateQuestion = () => {
    if (!questionText.trim()) {
      alert('Please enter a question.')
      return
    }

    if (!questionType) {
      alert('Please select a question type.')
      return
    }

    const newQuestion = createQuizQuestion(
      questionType,
      questionText,
      codeSnippet,
      mcqOptions,
      correctAnswer
    )

    setFormData((prev) => ({
      ...prev,
      quiz: [...prev.quiz, newQuestion],
    }))

    resetForm()
    setIsQuestionModalOpen(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const fileName = e.target.files[0].name // Get just the file name
      setFormData((prev) => ({
        ...prev,
        file: fileName, // Store as string
      }))
    }
  }

  const toggleTag = (tag: string) => {
    setFormData((prev) => {
      if (prev.tags.includes(tag)) {
        return {
          ...prev,
          tags: prev.tags.filter((t) => t !== tag),
        }
      }
      return {
        ...prev,
        tags: [...prev.tags, tag],
      }
    })
  }

  const handleQuizUpdate = (
    newQuiz: QuizQuestion[] | ((prev: QuizQuestion[]) => QuizQuestion[])
  ) => {
    setFormData((prev) => ({
      ...prev,
      quiz: typeof newQuiz === 'function' ? newQuiz(prev.quiz) : newQuiz,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  const handleModalClose = () => {
    setFormData({
      id: 0,
      title: '',
      category: '',
      file: '',
      create_date: new Date().toISOString(),
      description: '',
      last_modify: new Date().toISOString(),
      learning_path: [],
      status: '',
      tags: [],
      quiz: [],
    })
    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={handleModalClose}
    >
      <div
        className="relative bg-white rounded-lg shadow-lg w-[1200px] p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          {editData ? 'Edit Module' : 'Create Module'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex space-x-6">
            <div className="w-[60%] space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Module Title</label>
                <input
                  type="text"
                  name="title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CustomDropdown
                  label="Category"
                  options={['Frontend', 'Backend', 'Mobile', 'DevOps']}
                  selectedValue={formData.category}
                  onChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                />

                <CustomDropdown
                  label="Status"
                  options={['Draft', 'Published', 'Archived']}
                  selectedValue={formData.status}
                  onChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <div className="relative">
                  <button
                    type="button"
                    className={`w-full px-3 py-2 border border-gray-300 rounded-md text-left ${
                      formData.tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
                    }`}
                    onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                  >
                    {formData.tags.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {formData.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`${getTagClass(tag)} text-xs px-2 py-1 rounded-full`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : (
                      'Select tags'
                    )}
                  </button>
                  {isTagDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 max-h-60 overflow-auto">
                      {availableTags.map((tag) => (
                        <div
                          key={tag}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                        >
                          <input
                            type="checkbox"
                            checked={formData.tags.includes(tag)}
                            onChange={() => toggleTag(tag)}
                            className="mr-2"
                          />
                          <label>{tag}</label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder:text-gray-400"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter description for the document..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Document File
                </label>
                <div className="mt-1 border-2 border-gray-300 border-dashed rounded-md pl-2">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                    <div className="flex items-center flex-1 min-w-0">
                      {formData.file ? (
                        <>
                          <div className="p-2 text-black text-2xl">
                            {(() => {
                              const fileName =
                                typeof formData.file === 'string' ? formData.file : formData.file
                              const ext = fileName.split('.').pop()?.toLowerCase()
                              switch (ext) {
                                case 'pdf':
                                  return <icon.pdfFile />
                                case 'doc':
                                  return <icon.docFile />
                                case 'docx':
                                  return <icon.docxFile />
                                case 'ppt':
                                  return <icon.pptFile />
                                case 'pptx':
                                  return <icon.pptxFile />
                                case 'txt':
                                  return <icon.txtFile />
                                default:
                                  return <icon.unknownFile />
                              }
                            })()}
                          </div>
                          <div className="text-sm text-gray-800 truncate">
                            <span className="font-medium">
                              {typeof formData.file === 'string' ? formData.file : formData.file}
                            </span>
                          </div>
                        </>
                      ) : (
                        <span className="text-gray-400 text-sm">No file chosen</span>
                      )}
                    </div>
                    <div className="shrink-0">
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        {formData.file ? 'Change File' : 'Choose File'}
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        accept=".mdx"
                        className="sr-only"
                        onChange={handleFileChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-px bg-gray-300"></div>

            <div className="w-[40%] space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Quiz</label>
                  <button
                    type="button"
                    className="bg-green-500 p-2 rounded text-white"
                    onClick={() => setIsChoiceModalOpen(true)}
                  >
                    <icon.plusSign />
                  </button>
                </div>
                <div className="bg-gray-300 w-full h-[1px]"></div>
                {formData.quiz.length > 0 && (
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={({ active, over }) => {
                      if (over && active.id !== over.id) {
                        const oldIndex = formData.quiz.findIndex((q) => q.id === active.id)
                        const newIndex = formData.quiz.findIndex((q) => q.id === over.id)
                        const reorderedQuiz = arrayMove(formData.quiz, oldIndex, newIndex)
                        setFormData((prev) => ({ ...prev, quiz: reorderedQuiz }))
                      }
                    }}
                  >
                    <SortableContext
                      items={formData.quiz.map((q) => q.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="mt-4 space-y-2">
                        {formData.quiz.map((q, index) => (
                          <SortableQuizCard
                            key={q.id}
                            question={q}
                            index={index}
                            quiz={formData.quiz}
                            setQuiz={handleQuizUpdate}
                            setIsQuestionModalOpen={setIsQuestionModalOpen}
                            setQuestionType={setQuestionType}
                            setQuestionText={setQuestionText}
                            setCodeSnippet={setCodeSnippet}
                            setCorrectAnswer={setCorrectAnswer}
                            setMcqOptions={setMcqOptions}
                            setLanguage={setLanguage}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}

                {isChoiceModalOpen && (
                  <div className="absolute right-5 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="p-2">
                      <h3 className="text-sm font-medium text-gray-700 mb-2 text-center">
                        Select Question Type
                      </h3>
                      <div className="bg-gray-300 w-full h-[1px]"></div>
                      <div className="space-y-1">
                        <button
                          className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
                          onClick={() => {
                            setQuestionType('mcq')
                            setIsQuestionModalOpen(true)
                            setIsChoiceModalOpen(false)
                          }}
                        >
                          Multiple Choice
                        </button>
                        <button
                          className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
                          onClick={() => {
                            setQuestionType('true_false')
                            setIsQuestionModalOpen(true)
                            setIsChoiceModalOpen(false)
                          }}
                        >
                          True/False
                        </button>
                        <button
                          className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
                          onClick={() => {
                            setQuestionType('code_question')
                            setIsQuestionModalOpen(true)
                            setIsChoiceModalOpen(false)
                          }}
                        >
                          Code Interpretation
                        </button>
                      </div>
                    </div>
                    <div className="border-t border-gray-200 px-2 py-1">
                      <button
                        className="w-full text-left px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 rounded"
                        onClick={() => setIsChoiceModalOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6">
            <button
              type="button"
              onClick={handleModalClose}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
              disabled={!formData.title || !formData.file || !formData.category}
            >
              {editData ? 'Update Module' : 'Create Module'}
            </button>
          </div>

          {isQuestionModalOpen && questionType === 'mcq' && (
            <MCQModal
              isOpen
              onClose={() => {
                setIsQuestionModalOpen(false)
                resetForm()
              }}
              questionText={questionText}
              setQuestionText={setQuestionText}
              codeSnippet={codeSnippet}
              setCodeSnippet={setCodeSnippet}
              mcqOptions={mcqOptions}
              addMcqOption={addMcqOption}
              updateMcqOption={updateMcqOption}
              correctAnswer={correctAnswer}
              setCorrectAnswer={setCorrectAnswer}
              onCreate={handleCreateQuestion}
            />
          )}

          {isQuestionModalOpen && questionType === 'true_false' && (
            <TrueFalseModal
              isOpen
              onClose={() => {
                setIsQuestionModalOpen(false)
                resetForm()
              }}
              questionText={questionText}
              setQuestionText={setQuestionText}
              codeSnippet={codeSnippet}
              setCodeSnippet={setCodeSnippet}
              correctAnswer={correctAnswer}
              setCorrectAnswer={setCorrectAnswer}
              onCreate={handleCreateQuestion}
            />
          )}

          {isQuestionModalOpen && questionType === 'code_question' && (
            <CodeModal
              isOpen
              onClose={() => {
                setIsQuestionModalOpen(false)
                resetForm()
              }}
              questionText={questionText}
              setQuestionText={setQuestionText}
              codeSnippet={codeSnippet}
              setCodeSnippet={setCodeSnippet}
              language={language}
              setLanguage={setLanguage}
              correctAnswer={correctAnswer}
              setCorrectAnswer={setCorrectAnswer}
              onCreate={handleCreateQuestion}
            />
          )}
        </form>
      </div>
    </div>,
    document.body
  )
}
