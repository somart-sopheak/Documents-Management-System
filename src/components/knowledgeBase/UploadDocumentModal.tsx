// components/knowledgeBase/admin/UploadDocumentModal.tsx

'use client'

import { icon } from '@/components/Icon'
import { availableTags } from '@/data/SampleData'
import { getTagClass } from '@/utils/TagUtils'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  title?: string
  onUpload: (document: {
    name: string
    category: string
    status: 'active' | 'inactive'
    tags: string[]
    file: File | null
    description: string
  }) => void
}

export default function UploadDocumentModal({ isOpen, onClose, title, onUpload }: ModalProps) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState<'active' | 'inactive'>('active')
  const [tags, setTags] = useState<string[]>([])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [description, setDescription] = useState('')
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpload({
      name,
      category,
      status,
      tags,
      file: selectedFile,
      description,
    })
    // Reset form
    setName('')
    setCategory('')
    setStatus('active')
    setTags([])
    setSelectedFile(null)
    setDescription('')
    onClose()
  }

  const toggleTag = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag))
    } else {
      setTags([...tags, tag])
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h2 className="text-xl font-semibold mb-6 text-gray-800">{title}</h2>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Document Name */}
          <div>
            <label htmlFor="document-name" className="block text-sm font-medium text-gray-700 mb-1">
              Document Name
            </label>
            <input
              type="text"
              id="document-name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Category and Status */}
          <div className="grid grid-cols-2 gap-4">
            {/* Category Dropdown */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                id="category"
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800
                `}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="frontend" className="text-gray-800">
                  Frontend
                </option>
                <option value="backend" className="text-gray-800">
                  Backend
                </option>
                <option value="mobile" className="text-gray-800">
                  Mobile
                </option>
                <option value="devops" className="text-gray-800">
                  DevOps
                </option>
              </select>
            </div>

            {/* Status Dropdown */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'inactive')}
              >
                <option value="active" className="text-gray-800">
                  Active
                </option>
                <option value="inactive" className="text-gray-800">
                  Inactive
                </option>
              </select>
            </div>
          </div>

          {/* Tags Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
            <div className="relative">
              <button
                type="button"
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center ${
                  tags.length > 0 ? 'text-gray-800' : 'text-[#c4c8cf]'
                }`}
                onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
              >
                <div className="flex flex-wrap gap-1 items-center min-h-[1.5rem]">
                  {tags.length > 0 ? (
                    tags.map((tag, index) => {
                      const tagClass = getTagClass(tag)
                      return (
                        <span key={index} className={`tag-badge ${tagClass} text-[10px]`}>
                          {tag}
                        </span>
                      )
                    })
                  ) : (
                    <span>Select tags...</span>
                  )}
                </div>
                <svg
                  className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                    isTagDropdownOpen ? 'rotate-180' : ''
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isTagDropdownOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 focus:outline-none max-h-60 overflow-auto">
                  {/* Clear All Button */}
                  {tags.length > 0 && (
                    <div className="pl-4 pt-2 pb-1">
                      <button
                        type="button"
                        onClick={() => setTags([])}
                        className="w-full text-left text-sm text-red-600 hover:text-red-800 font-medium"
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                  {/* Tag checkboxes */}
                  {availableTags.map((tag) => (
                    <div
                      key={tag}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                    >
                      <input
                        type="checkbox"
                        id={`tag-${tag}`}
                        checked={tags.includes(tag)}
                        onChange={() => toggleTag(tag)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-3"
                      />
                      <label
                        htmlFor={`tag-${tag}`}
                        className="block w-full cursor-pointer capitalize text-gray-800"
                      >
                        {tag}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Document File</label>
            <div className="mt-1 border-2 border-gray-300 border-dashed rounded-md pl-2">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                {/* File Info Section */}
                <div className="flex items-center flex-1 min-w-0">
                  {selectedFile ? (
                    <>
                      {/* File Icon */}
                      <div className="p-2 text-black text-2xl">
                        {(() => {
                          const ext = selectedFile.name.split('.').pop()?.toLowerCase()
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

                      {/* File Name */}
                      <div className="text-sm text-gray-800 truncate">
                        <span className="font-medium">{selectedFile.name}</span>
                      </div>
                    </>
                  ) : (
                    <span className="text-gray-400 text-sm">No file chosen</span>
                  )}
                </div>

                {/* Upload Button */}
                <div className="shrink-0">
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    {selectedFile ? 'Change File' : 'Choose File'}
                  </label>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                    className="sr-only"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder:text-[#c4c8cf]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description for the document..."
            />
          </div>

          {/* Submit and Cancel Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              disabled={!name || !selectedFile || !category}
            >
              Upload Document
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
