const ProfileTabContent = ({ activeTab }: { activeTab: string }) => {
  return (
    <div className="bg-white rounded-b-xl shadow-sm p-6">
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <CurrentLearningPlan />
          <Achievements />
        </div>
      )}

      {activeTab === 'courses' && <CourseContent />}

      {activeTab === 'certificates' && <CertificateContent />}
    </div>
  )
}

const CurrentLearningPlan = () => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Learning Path</h3>
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xl font-bold text-gray-900">Advanced React Development</h4>
            <p className="text-gray-600">Master modern React patterns and best practices</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">75%</div>
            <div className="text-sm text-gray-600">Complete</div>
          </div>
        </div>
        <div className="w-full bg-white rounded-full h-2 mb-4">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">3 of 4 modules completed</span>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Continue Learning
          </button>
        </div>
      </div>
    </div>
  )
}

const Achievements = () => {
  const achievements = [
    {
      title: 'JavaScript Master',
      desc: 'Completed all JS fundamentals',
      icon: '🏅',
      color: 'yellow',
    },
    {
      title: 'Speed Learner',
      desc: 'Finished 3 courses this month',
      icon: '⚡',
      color: 'blue',
    },
    {
      title: 'Perfect Score',
      desc: '100% on React Hooks quiz',
      icon: '💯',
      color: 'green',
    },
  ]
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {achievements.map((x, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">{x.icon}</div>
            <h4 className="font-semibold text-gray-900">{x.title}</h4>
            <p className="text-sm text-gray-600">{x.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const CourseContent = () => {
  const courses = [
    {
      title: 'React Fundamentals',
      progress: 100,
      status: 'completed',
      duration: '8 hours',
      rating: 5,
    },
    {
      title: 'Advanced JavaScript',
      progress: 75,
      status: 'in-progress',
      duration: '12 hours',
      rating: 0,
    },
    {
      title: 'Node.js Backend',
      progress: 45,
      status: 'in-progress',
      duration: '15 hours',
      rating: 0,
    },
    {
      title: 'TypeScript Basics',
      progress: 100,
      status: 'completed',
      duration: '6 hours',
      rating: 4,
    },
    {
      title: 'Database Design',
      progress: 30,
      status: 'in-progress',
      duration: '10 hours',
      rating: 0,
    },
    {
      title: 'API Development',
      progress: 0,
      status: 'not-started',
      duration: '14 hours',
      rating: 0,
    },
  ]
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">My Courses</h3>
        <div className="flex gap-2">
          <select className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm">
            <option>All Courses</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-semibold text-gray-900">{course.title}</h4>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  course.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : course.status === 'in-progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                }`}
              >
                {course.status === 'completed'
                  ? 'Completed'
                  : course.status === 'in-progress'
                    ? 'In Progress'
                    : 'Not Started'}
              </span>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
              <span>{course.duration}</span>
              {course.rating > 0 && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < course.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              )}
            </div>

            <button
              className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                course.status === 'completed'
                  ? 'bg-green-100 text-green-800 hover:bg-green-200'
                  : course.status === 'in-progress'
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {course.status === 'completed'
                ? 'Review Course'
                : course.status === 'in-progress'
                  ? 'Continue'
                  : 'Start Course'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const CertificateContent = () => {
  const certificates = [
    {
      title: 'React Developer Certification',
      issueDate: 'March 15, 2024',
      score: '98%',
      credentialId: 'RC-2024-001234',
    },
    {
      title: 'JavaScript Fundamentals',
      issueDate: 'February 28, 2024',
      score: '95%',
      credentialId: 'JS-2024-005678',
    },
    {
      title: 'Full Stack Development',
      issueDate: 'January 20, 2024',
      score: '92%',
      credentialId: 'FS-2024-009876',
    },
    {
      title: 'Database Management',
      issueDate: 'December 10, 2023',
      score: '89%',
      credentialId: 'DB-2023-012345',
    },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">My Certificates</h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Download All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">🏆</div>
              <button className="text-blue-600 hover:text-blue-800 text-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </button>
            </div>
            <h4 className="font-bold text-gray-900 mb-2">{cert.title}</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Issued: {cert.issueDate}</p>
              <p>Score: {cert.score}</p>
              <p>ID: {cert.credentialId}</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProfileTabContent
