// type BaseQuestion = {
//   id: string
//   question: string
//   codeSnippet?: string
// }

export interface MCQQuestion {
  id: string
  question: string
  codeSnippet?: string
  language?: string
  type: 'mcq'
  options: string[]
  correctAnswer: string
}

export interface TrueFalseQuestion {
  id: string
  question: string
  codeSnippet?: string
  language?: string
  type: 'true-false'
  correctAnswer: 'true' | 'false'
}

export interface CodeInterpretationQuestion {
  id: string
  question: string
  codeSnippet: string
  language: string
  type: 'code'
  correctAnswer: string
}

export type QuizQuestion = MCQQuestion | TrueFalseQuestion | CodeInterpretationQuestion
