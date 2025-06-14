import { useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../CustomDropdown'
import InputField from '../InputField'

export type EmployeeModalData = {
  id: number
  name: string
  role: string
  gmail: string
  phone: string
  img: string
  position: string
  status: string
  bank_account: string
  start_date: string
  last_modify: string
}

type Props = {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: EmployeeModalData) => void
  editData?: EmployeeModalData | null
}

export default function CreateEmployeeForm({ isOpen, onClose, onSubmit, editData = null }: Props) {
  const [formData, setFormData] = useState<EmployeeModalData>(
    editData || {
      id: 0,
      name: '',
      role: '',
      gmail: '',
      phone: '',
      img: '',
      position: '',
      status: '',
      bank_account: '',
      start_date: '',
      last_modify: new Date().toISOString().split('T')[0],
    }
  )
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editData) {
      setFormData(editData)
    } else {
      setFormData({
        id: 0,
        name: '',
        role: '',
        gmail: '',
        phone: '',
        img: '',
        position: '',
        status: '',
        bank_account: '',
        start_date: '',
        last_modify: new Date().toISOString().split('T')[0],
      })
    }
  }, [editData])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, img: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black bg-opacity-50 modalBackgroundColor"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-5xl max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {editData ? 'Edit Employee' : 'Create New Employee'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Image Upload + Some Fields */}
          <div className="flex flex-col gap-4">
            {/* Image Upload Section */}
            <div className="flex flex-col items-center">
              <div
                className="w-42 h-[221px] border-dashed border-2 border-gray-300 rounded-md flex items-center px-2 justify-center overflow-hidden cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={handleImageClick}
              >
                {formData.img ? (
                  <img src={formData.img} alt="Employee" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-center">
                    {editData ? 'No Image' : 'Click to Upload Image'}
                  </span>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                ref={fileInputRef}
              />
            </div>
            {/* Fields under Image */}
            <InputField
              label="Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter employee name"
              required
            />
            <InputField
              label="Email"
              type="email"
              name="gmail"
              value={formData.gmail}
              onChange={handleInputChange}
              placeholder="Enter email"
              required
            />
          </div>
          {/* Right Column: Remaining Fields */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-row gap-3">
              <div className="flex-1">
                <CustomDropdown
                  label="Role"
                  options={['Admin', 'Learner']}
                  selectedValue={formData.role}
                  onChange={(value) => setFormData((prev) => ({ ...prev, role: value }))}
                />
              </div>
              <div className="flex-1">
                <CustomDropdown
                  label="status"
                  options={['Active', 'Inactive']}
                  selectedValue={formData.status}
                  onChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
                />
              </div>
            </div>
            <InputField
              label="Position"
              type="text"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              placeholder="Enter position"
              required
            />
            <InputField
              label="Start Date"
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleInputChange}
              required
            />
            <InputField
              label="Contact Number"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter contact number"
              required
            />
            <InputField
              label="Bank Account"
              type="text"
              name="bank_account"
              value={formData.bank_account}
              onChange={handleInputChange}
              placeholder="Enter bank account"
              required
            />
          </div>
          {/* Buttons */}
          <div className="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              {editData ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
