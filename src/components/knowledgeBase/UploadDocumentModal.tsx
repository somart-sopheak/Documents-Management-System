// // components/knowledgeBase/admin/UploadDocumentModal.tsx

// 'use client'

// import { icon } from '@/components/Icon'
// import { availableTags } from '@/data/SampleData'
// import { getTagClass } from '@/utils/TagUtils'
// import React, { useState } from 'react'
// import { createPortal } from 'react-dom'
// import { CustomDropdown } from '../CustomDropdown'
// import InputField from '../InputField'

// type ModalProps = {
//   isOpen: boolean
//   onClose: () => void
//   title?: string
//   onUpload: (document: {
//     name: string
//     category: string
//     status: string
//     tags: string[]
//     file: File | null
//     description: string
//   }) => void
// }

// export default function UploadDocumentModal({ isOpen, onClose, title, onUpload }: ModalProps) {
//   const [name, setName] = useState('')
//   const [category, setCategory] = useState('')
//   const [status, setStatus] = useState('')
//   const [tags, setTags] = useState<string[]>([])
//   const [selectedFile, setSelectedFile] = useState<File | null>(null)
//   const [description, setDescription] = useState('')
//   const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)

//   if (!isOpen) return null

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     onUpload({
//       name,
//       category,
//       status,
//       tags,
//       file: selectedFile,
//       description,
//     })
//     // Reset form
//     setName('')
//     setCategory('')
//     setStatus('active')
//     setTags([])
//     setSelectedFile(null)
//     setDescription('')
//     onClose()
//   }

//   const toggleTag = (tag: string) => {
//     if (tags.includes(tag)) {
//       setTags(tags.filter((t) => t !== tag))
//     } else {
//       setTags([...tags, tag])
//     }
//   }

//   return createPortal(
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
//       onClick={onClose}
//     >
//       <div
//         className="relative bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto custom-scrollbar"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {title && <h2 className="text-xl font-semibold mb-6 text-gray-800">{title}</h2>}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Document Name */}
//           <InputField
//             label="Document Name"
//             type="text"
//             name="document_name"
//             placeholder="Enter document name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />

//           {/* Category and Status */}
//           <div className="grid grid-cols-2 gap-4">
//             {/* Category Dropdown */}
//             <CustomDropdown
//               label="Category"
//               options={['Frontend', 'Backend', 'Other']}
//               selectedValue={category}
//               onChange={(value) => setCategory(value)}
//             />

//             {/* Status Dropdown */}
//             <CustomDropdown
//               label="Status"
//               options={['Active', 'Inactive']}
//               selectedValue={status}
//               onChange={(value) => setCategory(value)} // Changed from e.target.value to value
//             />
//           </div>

//           {/* Tags Dropdown */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
//             <div className="relative">
//               <button
//                 type="button"
//                 className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center ${
//                   tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
//                 }`}
//                 onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
//               >
//                 <div className="flex flex-wrap gap-1 items-center min-h-[1.5rem]">
//                   {tags.length > 0 ? (
//                     tags.map((tag, index) => {
//                       const tagClass = getTagClass(tag)
//                       return (
//                         <span key={index} className={`tag-badge ${tagClass} text-[10px]`}>
//                           {tag}
//                         </span>
//                       )
//                     })
//                   ) : (
//                     <span>Select tags...</span>
//                   )}
//                 </div>
//                 <svg
//                   className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
//                     isTagDropdownOpen ? 'rotate-180' : ''
//                   }`}
//                   xmlns="http://www.w3.org/2000/svg"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                   aria-hidden="true"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </button>
//               {isTagDropdownOpen && (
//                 <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 focus:outline-none max-h-60 overflow-auto">
//                   {/* Clear All Button */}
//                   {tags.length > 0 && (
//                     <div className="pl-4 pt-2 pb-1">
//                       <button
//                         type="button"
//                         onClick={() => setTags([])}
//                         className="w-full text-left text-sm text-red-600 hover:text-red-800 font-medium"
//                       >
//                         Clear All
//                       </button>
//                     </div>
//                   )}
//                   {/* Tag checkboxes */}
//                   {availableTags.map((tag) => (
//                     <div
//                       key={tag}
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
//                     >
//                       <input
//                         type="checkbox"
//                         id={`tag-${tag}`}
//                         checked={tags.includes(tag)}
//                         onChange={() => toggleTag(tag)}
//                         className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-3"
//                       />
//                       <label
//                         htmlFor={`tag-${tag}`}
//                         className="block w-full cursor-pointer capitalize text-gray-800"
//                       >
//                         {tag}
//                       </label>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* File Upload */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Document File</label>
//             <div className="mt-1 border-2 border-gray-300 border-dashed rounded-md pl-2">
//               <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
//                 {/* File Info Section */}
//                 <div className="flex items-center flex-1 min-w-0">
//                   {selectedFile ? (
//                     <>
//                       {/* File Icon */}
//                       <div className="p-2 text-black text-2xl">
//                         {(() => {
//                           const ext = selectedFile.name.split('.').pop()?.toLowerCase()
//                           switch (ext) {
//                             case 'pdf':
//                               return <icon.pdfFile />
//                             case 'doc':
//                               return <icon.docFile />
//                             case 'docx':
//                               return <icon.docxFile />
//                             case 'ppt':
//                               return <icon.pptFile />
//                             case 'pptx':
//                               return <icon.pptxFile />
//                             case 'txt':
//                               return <icon.txtFile />
//                             default:
//                               return <icon.unknownFile />
//                           }
//                         })()}
//                       </div>

//                       {/* File Name */}
//                       <div className="text-sm text-gray-800 truncate">
//                         <span className="font-medium">{selectedFile.name}</span>
//                       </div>
//                     </>
//                   ) : (
//                     <span className="text-gray-400 text-sm">No file chosen</span>
//                   )}
//                 </div>

//                 {/* Upload Button */}
//                 <div className="shrink-0">
//                   <label
//                     htmlFor="file-upload"
//                     className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//                   >
//                     {selectedFile ? 'Change File' : 'Choose File'}
//                   </label>
//                   <input
//                     id="file-upload"
//                     name="file-upload"
//                     type="file"
//                     accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
//                     className="sr-only"
//                     onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Description */}
//           <div>
//             <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
//               Description
//             </label>
//             <textarea
//               id="description"
//               rows={3}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder:text-gray-400"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Enter description for the document..."
//             />
//           </div>

//           {/* Submit and Cancel Buttons */}
//           <div className="flex justify-end gap-3 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
//               disabled={!name || !selectedFile || !category}
//             >
//               Upload Document
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>,
//     document.body
//   )
// }

'use client'

import { icon } from '@/components/Icon'
import { availableTags } from '@/data/SampleData'
import { getTagClass } from '@/utils/TagUtils'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { CustomDropdown } from '../CustomDropdown'
import InputField from '../InputField'

type Document = {
  id: number
  title: string
  category: string
  status: string
  tags: string[]
  file: File | string
  description: string
  last_modify: string
}

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  onUpload: (data: {
    title: string
    category: string
    status: string
    tags: string[]
    file: string | File
    description: string
  }) => void
  editData?: Document | null
}

export default function UploadDocumentModal({
  isOpen,
  onClose,
  onUpload,
  editData = null,
}: ModalProps) {
  const [formData, setFormData] = useState<Document>(
    editData || {
      id: 0,
      title: '',
      category: '',
      status: '',
      tags: [],
      file: '',
      description: '',
      last_modify: '',
    }
  )
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpload({
      title: formData.title,
      category: formData.category,
      status: formData.status,
      tags: formData.tags,
      file: formData.file,
      description: formData.description,
    })
    // Reset form
    setFormData({
      id: 0,
      title: '',
      category: '',
      status: '',
      tags: [],
      file: '',
      description: '',
      last_modify: '',
    })
    onClose()
  }

  const toggleTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
    }))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    if (file) {
      setFormData((prev) => ({ ...prev, file }))
    }
  }

  const handleDropdownChange = (name: keyof Document, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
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
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          {editData ? 'Edit Document' : 'Upload New Document'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Document Name */}
          <InputField
            label="Document Name"
            type="text"
            name="title"
            placeholder="Enter document name"
            value={formData.title}
            onChange={handleInputChange}
            required
          />

          {/* Category and Status */}
          <div className="grid grid-cols-2 gap-4">
            {/* Category Dropdown */}
            <CustomDropdown
              label="Category"
              options={['Frontend', 'Backend', 'Other']}
              selectedValue={formData.category}
              onChange={(value) => handleDropdownChange('category', value)}
            />

            {/* Status Dropdown */}
            <CustomDropdown
              label="Status"
              options={['Active', 'Inactive']}
              selectedValue={formData.status}
              onChange={(value) => handleDropdownChange('status', value)}
            />
          </div>

          {/* Tags Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
            <div className="relative">
              <button
                type="button"
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center ${
                  formData.tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
                }`}
                onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
              >
                <div className="flex flex-wrap gap-1 items-center min-h-[1.5rem]">
                  {formData.tags.length > 0 ? (
                    formData.tags.map((tag, index) => {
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
                  {formData.tags.length > 0 && (
                    <div className="pl-4 pt-2 pb-1">
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, tags: [] }))}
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
                        checked={formData.tags.includes(tag)}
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
                  {formData.file ? (
                    <>
                      {/* File Icon */}
                      <div className="p-2 text-black text-2xl">
                        {(() => {
                          const fileName =
                            typeof formData.file === 'string' ? formData.file : formData.file.name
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

                      {/* File Name */}
                      <div className="text-sm text-gray-800 truncate">
                        <span className="font-medium">
                          {typeof formData.file === 'string' ? formData.file : formData.file.name}
                        </span>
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
                    {formData.file ? 'Change File' : 'Choose File'}
                  </label>
                  <input
                    id="file-upload"
                    name="file"
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                    className="sr-only"
                    onChange={handleFileChange}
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
              name="description"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder:text-gray-400"
              value={formData.description}
              onChange={handleInputChange}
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
              disabled={!formData.title || !formData.file || !formData.category}
            >
              {editData ? 'Update Document' : 'Upload Document'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
