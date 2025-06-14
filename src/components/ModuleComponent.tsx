'use client'

import {
  CodeBlock,
  CodeInterpretationBlock,
  HeaderBlock,
  ListBlock,
  MCQBlock,
  ParagraphBlock,
  TableBlock,
  TrueFalseBlock,
} from '@/utils/module'
import React, { JSX } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { nightOwl } from 'react-syntax-highlighter/dist/esm/styles/prism'

// Header Renderer
export const HeaderRenderer: React.FC<{ block: HeaderBlock }> = ({ block }) => {
  const Tag = `h${block.level}` satisfies keyof JSX.IntrinsicElements
  return (
    <Tag
      className={`
        font-bold text-black mb-4 transition-colors duration-200
        ${
          block.level === 1
            ? 'text-2xl border-b focus:ring-2 focus:ring-blue-300'
            : block.level === 2
            ? 'text-xl'
            : 'text-lg'
        }
        hover:text-gray-700 focus:outline-none 
        mb-6  pb-3
      `}
    >
      {block.content}
    </Tag>
  )
}

// Paragraph Renderer
export const ParagraphRenderer: React.FC<{ block: ParagraphBlock }> = ({ block }) => (
  <p className="text-gray-700 text-base leading-relaxed mb-6 tracking-wide">{block.content}</p>
)

// List Renderer
export const ListRenderer: React.FC<{ block: ListBlock }> = ({ block }) => (
  <ul className="space-y-3 ml-8 mb-6">
    {block.items.map((item, index) => (
      <li key={index} className="flex items-start group">
        <span className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0 transition-transform duration-200 group-hover:scale-125"></span>
        <span className="text-gray-700 text-base">{item}</span>
      </li>
    ))}
  </ul>
)

// Code Renderer
export const CodeRenderer: React.FC<{ block: CodeBlock }> = ({ block }) => {
  const language = block.language || 'text' // Fallback to plain text if no language specified
  return (
    <div className="relative bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm my-6 shadow-md border border-gray-700">
      {block.language && (
        <span className="absolute top-2 right-4 text-xs text-gray-400 font-semibold uppercase tracking-wider">
          {block.language}
        </span>
      )}
      <SyntaxHighlighter
        language={language}
        style={nightOwl} // Ensure this is imported from 'react-syntax-highlighter/dist/esm/styles/prism/one-dark'
        customStyle={{
          background: 'transparent',
          padding: '0',
          margin: '0',
          fontSize: '0.95rem',
          lineHeight: '1.6',
          borderRadius: '0.5rem',
        }}
        showLineNumbers
        lineNumberStyle={{
          color: '#7e8a97', // Softer line numbers that still contrast well
          marginRight: '1rem',
          minWidth: '2.5ch',
          textAlign: 'right',
        }}
      >
        {block.code.trim()}
      </SyntaxHighlighter>
    </div>
  )
}

// MCQ Renderer
export const MCQRenderer: React.FC<{ block: MCQBlock }> = ({ block }) => {
  // Generate labels like A, B, C, etc.
  const getOptionIndex = (label: string) => {
    return label.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0)
  }

  const correctIndex = getOptionIndex(block.correctAnswer)

  return (
    <div className="border border-gray-200 p-6 rounded-lg bg-white my-6 shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="font-semibold text-gray-800 text-lg mb-4">{block.question}</div>

      {block.codeSnippet && (
        <div className="relative bg-gray-900 text-white p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4 shadow-inner border border-gray-700">
          {block.language && block.language !== 'text' && (
            <span className="absolute top-2 right-4 text-xs text-gray-400 font-semibold">
              {(block.language || 'python').toUpperCase()}
            </span>
          )}
          <SyntaxHighlighter
            language={block.language || 'Unknown'}
            style={nightOwl}
            customStyle={{
              background: 'transparent',
              padding: '0',
              margin: '0',
              borderRadius: '0.5rem',
            }}
            showLineNumbers
          >
            {block.codeSnippet.trim()}
          </SyntaxHighlighter>
        </div>
      )}

      <ul className="space-y-3 mb-4">
        {block.options.map((opt, index) => {
          const isCorrect = index === correctIndex
          return (
            <li key={index} className="flex items-start text-gray-700">
              <span className="inline-flex items-center justify-center w-6 h-6 mr-1 rounded-full font-semibold text-md">
                {String.fromCharCode(65 + index)}.
              </span>
              <span className={`${isCorrect ? 'text-green-600' : 'text-black'}`}>{opt}</span>
              {isCorrect && <span className="ml-2 text-green-600 font-medium">(Correct)</span>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// True False Renderer
export const TrueFalseRenderer: React.FC<{ block: TrueFalseBlock }> = ({ block }) => (
  <div className="border border-gray-200 p-6 rounded-lg bg-white my-6 shadow-md hover:shadow-lg transition-shadow duration-200">
    <div className="font-semibold text-gray-800 text-lg mb-3">{block.question}</div>
    {block.codeSnippet && (
      <div className="relative bg-gray-900 text-white p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4 shadow-inner border border-gray-700">
        {block.language && block.language !== 'text' && (
          <span className="absolute top-2 right-4 text-xs text-gray-400 font-semibold">
            {(block.language || 'python').toUpperCase()}
          </span>
        )}
        <SyntaxHighlighter
          language={block.language || 'Unknown'}
          style={nightOwl}
          customStyle={{
            background: 'transparent',
            padding: '0',
            margin: '0',
            borderRadius: '0.5rem',
          }}
          showLineNumbers
        >
          {block.codeSnippet.trim()}
        </SyntaxHighlighter>
      </div>
    )}
    <div className="mt-2 text-green-700 font-medium">
      <strong>Correct Answer:</strong> {block.correctAnswer}
    </div>
  </div>
)

// Code Interpretation Renderer
export const CodeQuestionRenderer: React.FC<{ block: CodeInterpretationBlock }> = ({ block }) => {
  const language = block.language || 'Unknown'
  return (
    <div className="border border-gray-200 p-6 rounded-lg bg-white my-6 shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="font-semibold text-gray-800 text-lg mb-3">{block.question}</div>
      <div className="relative bg-gray-900 text-white p-4 rounded-lg overflow-x-auto font-mono text-sm mb-4 shadow-inner border border-gray-700">
        {language !== 'text' && (
          <span className="absolute top-2 right-4 text-xs text-gray-400 font-semibold">
            {language.toUpperCase()}
          </span>
        )}
        <SyntaxHighlighter
          language={language}
          style={nightOwl}
          customStyle={{
            background: 'transparent',
            padding: '0',
            margin: '0',
            borderRadius: '0.5rem',
          }}
          showLineNumbers
        >
          {block.codeSnippet.trim()}
        </SyntaxHighlighter>
      </div>
      <div className="mt-2 text-green-700 font-medium">
        <strong>Correct Answer:</strong> {block.correctAnswer}
      </div>
    </div>
  )
}

// Table Renderer
export const TableRenderer: React.FC<{ block: TableBlock }> = ({ block }) => {
  return (
    <div className="overflow-x-auto my-8 mx-auto max-w-7xl rounded-xl">
      <table className="min-w-full bg-gradient-to-b from-white to-gray-50 border border-gray-300 rounded-xl">
        <thead>
          <tr className="bg-blue-600 text-white text-sm uppercase font-medium">
            {block.headers.map((header, idx) => (
              <th key={idx} className="py-4 px-6 text-left first:pl-8 last:pr-8" scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-gray-800 text-sm font-normal">
          {block.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-t border-gray-200 hover:bg-blue-100 transition-colors duration-200 group"
            >
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-4 px-6 first:pl-8 last:pr-8 whitespace-nowrap">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
