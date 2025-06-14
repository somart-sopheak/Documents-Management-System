'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'

// Dynamically import the Lottie player with SSR disabled
const LottiePlayer = dynamic(
  () => import('@lottiefiles/react-lottie-player').then((mod) => mod.Player),
  {
    ssr: false,
    loading: () => <div className="w-[500px] h-[200px] mb-8" />, // Optional placeholder
  }
)

export default function NotFound() {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#062D74] text-white px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-[500px] h-[200px] mb-8"
      >
        <LottiePlayer
          autoplay
          loop
          src="/animation/not-found.json"
          style={{ width: '100%', height: '100%' }}
        />
      </motion.div>

      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Page Not Found
      </motion.h1>

      <motion.p
        className="text-lg text-gray-300 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Oops! The page you're looking for doesn't exist.
      </motion.p>

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <button
          onClick={() => router.back()}
          className="px-6 py-3 bg-white text-[#062D74] font-semibold rounded-lg shadow-md transition hover:shadow-lg"
        >
          Go Back
        </button>
      </motion.div>
    </div>
  )
}
