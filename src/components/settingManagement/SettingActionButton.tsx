const SettingActionButton = ({ handleSave }: { handleSave: () => void }) => {
  return (
    <div className="flex justify-end gap-4">
      <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors">
        Cancel
      </button>
      <button
        onClick={handleSave}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
      >
        Save Changes
      </button>
    </div>
  )
}

export default SettingActionButton
