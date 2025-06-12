import { AiFillPlusCircle } from 'react-icons/ai'
import { FAQ } from '.'

interface Props {
  editingFaq: FAQ | null
  newQuestion: string
  setNewQuestion: (v: string) => void
  setNewAnswer: (v: string) => void
  newAnswer: string
  cancelEdit: () => void
  updateFAQ: () => void
  addFAQ: () => void
}

const FaqsForm: React.FC<Props> = ({
  editingFaq,
  newQuestion,
  setNewQuestion,
  setNewAnswer,
  newAnswer,
  cancelEdit,
  updateFAQ,
  addFAQ,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-black">
      <h2 className="text-xl font-semibold mb-4">{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700">
            Question
          </label>
          <input
            type="text"
            id="question"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter your question"
          />
        </div>
        <div>
          <label htmlFor="answer" className="block text-sm font-medium text-gray-700">
            Answer
          </label>
          <textarea
            id="answer"
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            rows={4}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter your answer"
          />
        </div>
        <div className="flex justify-end space-x-3">
          {editingFaq ? (
            <>
              <button
                onClick={cancelEdit}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                onClick={updateFAQ}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Update FAQ
              </button>
            </>
          ) : (
            <button
              onClick={addFAQ}
              className="cursor-pointer inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <AiFillPlusCircle className="mr-2" />
              Add FAQ
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default FaqsForm
