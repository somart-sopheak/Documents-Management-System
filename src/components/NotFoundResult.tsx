import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

// Dynamically import the Lottie player with SSR disabled
const LottiePlayer = dynamic(
  () => import('@lottiefiles/react-lottie-player').then((mod) => mod.Player),
  {
    ssr: false,
    loading: () => <div className="w-[500px] h-[200px] mb-8" />, // Optional placeholder
  }
)

const NotFoundResult = ({ text }: { text?: string }) => {
  return (
    <div className="h-50 grid place-content-center text-red-500">
      <div className="flex flex-col items-center gap-2">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="w-[200px] h-[200px] text-red-500"
        >
          <LottiePlayer
            autoplay
            loop
            src="/animation/no-data.json"
            style={{ width: '100%', height: '100%' }}
          />
          {text || ' Courses Not Found!'}
        </motion.div>
<<<<<<< HEAD
=======

>>>>>>> be310997522174efaf86792b8cb76f12c2bfa322
      </div>
    </div>
  )
}

export default NotFoundResult
