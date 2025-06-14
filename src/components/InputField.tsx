import React from 'react'

type InputFieldProps = {
  type: 'text' | 'email' | 'tel' | 'date'
  name: string
  label: string
  readonly?: boolean
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  required?: boolean
}

export default function InputField({
  type,
  name,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  readonly = false,
}: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2 border placeholder:text-gray-400 text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        required={required}
        readOnly={readonly}
      />
    </div>
  )
}
