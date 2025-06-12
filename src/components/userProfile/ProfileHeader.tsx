import Image from 'next/image'

const ProfileHeader = () => {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Profile Avatar */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg p-2 bg-white">
              <Image
                src="/img/logo.png"
                alt="Profile picture"
                width={128}
                height={128}
                className="object-cover"
              />
            </div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold">Mr. Google</h1>
                <p className="text-blue-100 text-md">Full Stack Developer</p>
              </div>
              <div className="mt-4 md:mt-0">
                <button className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-2 rounded-lg font-medium transition-colors">
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Learning Progress */}
            <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm">78%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div className="bg-yellow-400 h-3 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <p className="text-xs text-blue-100 mt-2">12 of 15 courses completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader
