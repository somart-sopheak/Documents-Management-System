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
}

export interface CodeBlock {
  type: 'code'
  language: 'javascript' | 'python' | 'html' | 'css' | 'other'
  code: string
}

export interface MCQBlock {
  type: 'mcq'
  question: string
  codeSnippet?: string
  language?: string
  options: string[]
  correctAnswer: string // e.g., 'A', 'B', etc.
}

export interface TrueFalseBlock {
  type: 'true_false'
  question: string
  language?: string
  codeSnippet?: string
  correctAnswer: string
}

export interface CodeInterpretationBlock {
  type: 'code_question'
  question: string
  codeSnippet: string
  language?: string
  correctAnswer: string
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
  | CodeInterpretationBlock
  | TableBlock
