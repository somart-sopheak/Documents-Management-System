'use client'

import { availableTags, moduleData } from '@/data/SampleData'
import { getTagClass } from '@/utils/TagUtils'
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { CustomDropdown } from '../CustomDropdown'
import { icon } from '../Icon'
import ModuleSelectionModal from './ModuleSelectModal'
import { Course } from '@/utils/ModuleType'

// type Module = {
//   id: number
//   name: string
//   category: string
//   status: number
//   create_date: string
//   tag: string[]
//   learning_path: number[]
//   description: string
//   last_modify: string
//   content: ContentBlock[]
// }

type Path = {
  id: number
  title: string
  create_date: string
  last_modify: string
  description: string
  step: number[]
  level: string
  tag: string[]
  assignee: string[]
  category: string
  status: number
}

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (path: Path) => void
  path?: Path | null // For edit mode
}

// Draggable Module Card Component
const SortableModuleCard = ({ module }: { module: Course }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: module.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-3 bg-white border border-gray-200 rounded-md shadow-sm cursor-grab w-full mr-2
      "
    >
      {module.title}
    </div>
  )
}

export default function CreateLearningPathModal({ isOpen, onClose, onSubmit, path }: ModalProps) {
  // Form Fields
  const [title, setTitle] = useState(path?.title || '')
  const [description, setDescription] = useState(path?.description || '')
  const [category, setCategory] = useState(path?.category || '')
  const [level, setLevel] = useState(path?.level || '')
  const [tags, setTags] = useState<string[]>(path?.tag || [])
  const [assignees, setAssignees] = useState<string[]>(path?.assignee || [])
  const [status, setStatus] = useState<number>(path?.status || 1)
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false)
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false)

  // Drag & Drop
  const [selectedModules, setSelectedModules] = useState<Course[]>(() => {
    if (!path?.step) return []

    return path.step
      .map((id) => moduleData.find((mod) => mod.id === id))
      .filter((mod): mod is Course => Boolean(mod))
  })

  const toggleTag = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag))
    } else {
      setTags([...tags, tag])
    }
  }

  // Sensors for DnD
  const pointerSensor = useSensor(PointerSensor)
  const keyboardSensor = useSensor(KeyboardSensor)
  const sensors = [pointerSensor, keyboardSensor]

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const now = new Date().toISOString()
    const finalPath: Path = {
      id: path?.id || Math.floor(Math.random() * 1000), // temp ID
      title,
      description,
      category,
      level,
      tag: tags,
      assignee: assignees,
      create_date: path?.create_date || now.split('T')[0],
      last_modify: now.split('T')[0],
      step: selectedModules.map((m) => m.id),
      status,
    }

    onSubmit(finalPath)
    onClose()
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) return

    if (active.id !== over.id) {
      const oldIndex = selectedModules.findIndex((m) => m.id === active.id)
      const newIndex = selectedModules.findIndex((m) => m.id === over.id)
      const reordered = arrayMove(selectedModules, oldIndex, newIndex)
      setSelectedModules(reordered)
    }
  }

  // const toggleModule = (module: Module) => {
  //   if (selectedModules.some((m) => m.id === module.id)) {
  //     setSelectedModules(selectedModules.filter((m) => m.id !== module.id))
  //   } else {
  //     setSelectedModules([...selectedModules, module])
  //   }
  // }

  const handleModalClose = () => {
    // Reset the quiz and all other form states
    setTitle('')
    setCategory('')
    setStatus(1)
    setTags([])
    setAssignees([])
    setLevel('')
    setDescription('')
    setSelectedModules([])

    // Close the modal
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={handleModalClose}
    >
      <div
        className="relative bg-white rounded-lg shadow-lg w-[1000px] p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-6 text-gray-800">Create Learning Path</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex space-x-6">
            {/* Left Side - General Info */}
            <div className="w-[60%] space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                  Learning Path Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category Dropdown */}
                <CustomDropdown
                  label="Category"
                  options={['Frontend', 'Backend', 'Full-Stack']}
                  selectedValue={category}
                  onChange={(value) => setCategory(value)}
                />

                {/* Level Dropdown */}
                <CustomDropdown
                  label="Level"
                  options={['Beginner', 'Intermediate', 'Advanced']}
                  selectedValue={level}
                  onChange={(value) => setLevel(value)}
                />
              </div>
              {/* Tags Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <div className="relative">
                  <button
                    type="button"
                    className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center ${
                      tags.length > 0 ? 'text-gray-800' : 'text-gray-400'
                    }`}
                    onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                  >
                    <div className="flex flex-wrap gap-1 items-center min-h-[1.5rem]">
                      {tags.length > 0 ? (
                        tags.map((tag, index) => {
                          const tagClass = getTagClass(tag)
                          return (
                            <span
                              key={index}
                              className={`tag-badge ${tagClass} text-xs px-2 py-1 rounded-full`}
                            >
                              {tag}
                            </span>
                          )
                        })
                      ) : (
                        <span>Select tags</span>
                      )}
                    </div>
                    <svg
                      className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                        isTagDropdownOpen ? 'rotate-180' : ''
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  {isTagDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 ring-1 ring-black ring-opacity-5 max-h-40 overflow-auto">
                      {tags.length > 0 && (
                        <div className="pl-4 pt-2 pb-1">
                          <button
                            type="button"
                            onClick={() => setTags([])}
                            className="text-sm text-red-600 hover:text-red-800"
                          >
                            Clear All
                          </button>
                        </div>
                      )}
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
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-2"
                          />
                          <label htmlFor={`tag-${tag}`} className="capitalize text-gray-800">
                            {tag}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-black px-3 py-2 border border-gray-300 rounded-md shadow-sm text-left focus:outline-none focus:ring-blue-500 focus:border-blue-500 flex justify-between items-center"
                />
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="w-px bg-gray-300"></div>

            {/* Right Side - Module Selection */}
            <div className="w-[50%] space-y-6 flex flex-col">
              <div className="flex-1 flex flex-col">
                <div className="flex flex-row items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-700">Select Modules</h3>
                  <button
                    type="button"
                    onClick={() => setIsModuleModalOpen(true)}
                    className="flex items-center justify-center p-1 rounded-sm text-white bg-green-500 hover:text-green-500 hover:bg-white"
                  >
                    <icon.plusSign />
                  </button>
                </div>
                <div className="bg-gray-100 border-gray-300 border overflow-auto custom-scrollbar text-black p-3 rounded-md flex-1 max-h-[350px] flex flex-col">
                  {selectedModules.length > 0 ? (
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={handleDragEnd}
                    >
                      <SortableContext
                        items={selectedModules.map((m) => m.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <div className="space-y-2 flex-1 overflow-y-auto">
                          {selectedModules.map((module, index) => (
                            <div key={module.id} className="flex items-center">
                              <span className="w-8 text-gray-600">{index + 1}.</span>
                              <SortableModuleCard module={module} />
                            </div>
                          ))}
                        </div>
                      </SortableContext>
                    </DndContext>
                  ) : (
                    <div className="text-center text-gray-400 text-sm flex items-center justify-center h-full">
                      No modules added yet.
                    </div>
                  )}
                </div>
              </div>

              {/* Module Selection Modal */}
              {isModuleModalOpen && (
                <ModuleSelectionModal
                  isOpen={isModuleModalOpen}
                  onClose={() => setIsModuleModalOpen(false)}
                  moduleData={moduleData}
                  selectedModules={selectedModules}
                  onSubmit={(modules) => setSelectedModules(modules)}
                />
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={handleModalClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {path ? 'Update Path' : 'Create Path'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
