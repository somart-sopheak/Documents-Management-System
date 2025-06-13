import { useState } from 'react'

type CustomDropdownProps = {
  label: string
  options: string[]
  selectedValue: string | null
  onChange: (value: string) => void
}

export const CustomDropdown = ({
  label,
  options,
  selectedValue,
  onChange,
}: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (value: string) => {
    onChange(value)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <button
        type="button"
        className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-left flex justify-between items-center ${
          !selectedValue ? 'text-gray-400' : 'text-black'
        }`}
        onClick={() => {
          console.log('Toggling isOpen:', !isOpen)
          setIsOpen(!isOpen)
        }}
      >
        {selectedValue
          ? selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1)
          : `Choose ${label || 'option'}`}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 text-black rounded-md shadow-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <div
              key={option}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer capitalize"
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
