const CurrentLearningPath = () => {
  const percentage = 75
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Learning Path</h2>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium text-gray-800">Full Stack Development</h3>
          <span className="text-sm text-blue-600 font-medium">12 of 16 modules completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: percentage + '%' }}></div>
        </div>
      </div>
      <button className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
        Continue Learning
      </button>
    </div>
  )
}

export default CurrentLearningPath
