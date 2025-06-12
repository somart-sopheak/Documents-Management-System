type BaseQuestion = {
  id: string
  question: string
  codeSnippet?: string
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq'
  options: string[]
  correctAnswer: string
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false'
  correctAnswer: 'true' | 'false'
}

export interface CodeInterpretationQuestion extends BaseQuestion {
  type: 'code'
  correctAnswer: string
}

export type QuizQuestion = MCQQuestion | TrueFalseQuestion | CodeInterpretationQuestion
