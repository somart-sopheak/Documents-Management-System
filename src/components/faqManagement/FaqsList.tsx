import { FaPencilAlt, FaTrashAlt } from 'react-icons/fa'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import { FAQ } from '.'

interface Props {
  faqs: FAQ[]
  toggleFAQ: (v: string) => void
  startEdit: (v: FAQ) => void
  deleteFAQ: (v: string) => void
}

const FaqsList: React.FC<Props> = ({ faqs, toggleFAQ, startEdit, deleteFAQ }) => {
  return (
    <div className="space-y-4 mb-8">
      {faqs.map((faq) => (
        <div key={faq.id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <div
            className="px-4 py-5 sm:px-6 flex justify-between items-center cursor-pointer"
            onClick={() => toggleFAQ(faq.id)}
          >
            <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  startEdit(faq)
                }}
                className="text-blue-500 hover:text-blue-700 mr-2"
                aria-label="Edit FAQ"
              >
                <FaPencilAlt />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  deleteFAQ(faq.id)
                }}
                className="text-red-500 hover:text-red-700 mr-2"
                aria-label="Delete FAQ"
              >
                <FaTrashAlt />
              </button>
              {faq.isOpen ? (
                <IoIosArrowUp className="text-gray-600" />
              ) : (
                <IoIosArrowDown className="text-gray-600" />
              )}
            </div>
          </div>
          {faq.isOpen && (
            <div className="px-4 py-5 sm:px-6 border-t border-gray-200">
              <p className="text-gray-700">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default FaqsList
