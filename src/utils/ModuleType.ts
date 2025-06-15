// // Content Block Type
// export type ContentType =
//   | 'header'
//   | 'paragraph'
//   | 'list'
//   | 'code'
//   | 'mcq'
//   | 'true_false'
//   | 'code_question'
//   | 'table'

// export interface HeaderBlock {
//   type: 'header'
//   level: 1 | 2 | 3
//   content: string
// }

// export interface ParagraphBlock {
//   type: 'paragraph'
//   content: string
// }

// export interface ListBlock {
//   type: 'list'
//   items: string[]
// }

// export interface CodeBlock {
//   type: 'code'
//   language: 'javascript' | 'python' | 'html' | 'css' | 'other'
//   code: string
// }

// export interface MCQBlock {
//   type: 'mcq'
//   question: string
//   codeSnippet?: string
//   language?: string
//   options: string[]
//   correctAnswer: string // e.g., 'A', 'B', etc.
// }

// export interface TrueFalseBlock {
//   type: 'true_false'
//   question: string
//   language?: string
//   codeSnippet?: string
//   correctAnswer: string
// }

// export interface CodeInterpretationBlock {
//   type: 'code_question'
//   question: string
//   codeSnippet: string
//   language?: string
//   correctAnswer: string
// }

// export interface TableBlock {
//   type: 'table'
//   headers: string[]
//   rows: string[][]
// }

// export type ContentBlock =
//   | HeaderBlock
//   | ParagraphBlock
//   | ListBlock
//   | CodeBlock
//   | MCQBlock
//   | TrueFalseBlock
//   | CodeInterpretationBlock
//   | TableBlock
// // ================================

// // Question Type
// // export interface MCQQuestion {
// //   id: number
// //   question: string
// //   codeSnippet?: string
// //   language?: string
// //   type: 'mcq'
// //   options: string[]
// //   correctAnswer: string
// // }

// // export interface TrueFalseQuestion {
// //   id: number
// //   question: string
// //   codeSnippet?: string
// //   language?: string
// //   type: 'true_false'
// //   correctAnswer: 'true' | 'false'
// // }

// // export interface CodeInterpretationQuestion {
// //   id: number
// //   question: string
// //   codeSnippet: string
// //   language: string
// //   type: 'code_question'
// //   correctAnswer: string
// // }

// // export type QuizQuestion = MCQQuestion | TrueFalseQuestion | CodeInterpretationQuestion

// // Base question type with common properties
// type BaseQuestion = {
//   id: string
//   question: string
//   codeSnippet?: string
//   language?: string
// }

// // MCQ Question type
// export interface MCQQuestion extends BaseQuestion {
//   type: 'mcq'
//   options: string[]
//   correctAnswer: string
// }

// // True/False Question type
// export interface TrueFalseQuestion extends BaseQuestion {
//   type: 'true-false'
//   correctAnswer: 'true' | 'false'
// }

// // Code Interpretation Question type
// export interface CodeInterpretationQuestion extends BaseQuestion {
//   type: 'code-question'
//   codeSnippet: string // Required for code questions
//   language: string // Required for code questions
//   correctAnswer: string
// }

// export type QuizQuestion = MCQQuestion | TrueFalseQuestion | CodeInterpretationQuestion

// //=================================

// // Module Type
// export type Course = {
//   id: number
//   title: string
//   category: string
//   status: string
//   create_date: string
//   tags: string[]
//   file: File | string
//   learning_path: number[]
//   description: string
//   last_modify: string
//   quiz: QuizQuestion[]
// }

// Content Block Types
export type ContentType =
  | 'header'
  | 'paragraph'
  | 'list'
  | 'code'
  | 'mcq'
  | 'true_false'
  | 'code_question'
  | 'table'

export interface HeaderBlock {
  type: 'header'
  level: 1 | 2 | 3
  content: string
}

export interface ParagraphBlock {
  type: 'paragraph'
  content: string
}

export interface ListBlock {
  type: 'list'
  items: string[]
  ordered?: boolean // Added missing property
}

export interface CodeBlock {
  type: 'code'
  language: 'javascript' | 'python' | 'html' | 'css' | 'other'
  code: string
}

export interface MCQBlock {
  type: 'mcq'
  question: string
  options: string[]
  correctAnswer: string // e.g., 'A', 'B', etc.
  codeSnippet?: string
  language?: string
}

export interface TrueFalseBlock {
  type: 'true_false'
  question: string
  correctAnswer: boolean // Changed from string to boolean
  explanation?: string // Added missing property
  codeSnippet?: string
  language?: string
}

export interface CodeQuestionBlock {
  type: 'code_question'
  question: string
  codeSnippet: string
  language: string
  correctAnswer: string
  starterCode?: string // Added missing property
  solution?: string // Added missing property
}

export interface TableBlock {
  type: 'table'
  headers: string[]
  rows: string[][]
}

export type ContentBlock =
  | HeaderBlock
  | ParagraphBlock
  | ListBlock
  | CodeBlock
  | MCQBlock
  | TrueFalseBlock
  | CodeQuestionBlock
  | TableBlock

// Question Types
type BaseQuestion = {
  id: string
  question: string
  codeSnippet?: string
  language?: string
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq'
  options: string[]
  correctAnswer: string
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false' // Changed from 'true-false' to match ContentType
  correctAnswer: boolean // Changed from string to boolean
  explanation?: string
}

export interface CodeInterpretationQuestion extends BaseQuestion {
  type: 'code_question' // Changed from 'code-question' to match ContentType
  codeSnippet: string
  language: string
  correctAnswer: string
}

export type QuizQuestion = MCQQuestion | TrueFalseQuestion | CodeInterpretationQuestion

// Module Type
export type Course = {
  id: number
  title: string
  category: string
  status: string
  create_date: string
  tags: string[]
  file: string // Changed from File | string to just string (URL or path)
  learning_path: number[]
  description: string
  last_modify: string
  quiz: QuizQuestion[]
  content?: ContentBlock[] // Added missing property
}
