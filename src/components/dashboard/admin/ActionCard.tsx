'user client'

import { icon } from '@/components/Icon'
import { useRouter } from 'next/navigation'
import { ReactNode } from 'react'

type ActionCardProps = {
  title: string
  createAction: ReactNode
  onClick: () => void
  viewAction: ReactNode
  viewLink: string
  labelIcon: ReactNode
}

export function ActionCard({
  title,
  createAction,
  onClick,
  viewAction,
  viewLink,
  labelIcon,
}: ActionCardProps) {
  const router = useRouter()

  return (
    <div className="bg-white py-6 px-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg  transition-transform duration-200 hover:scale-105 not-last:duration-200 w-full h-full flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <div className="font-semibold text-gray-800">{title}</div>
        <div className="flex flex-row items-center justify-center rounded-lg text-3xl w-10 h-10">
          {labelIcon}
        </div>
      </div>

      <div className="flex gap-3 mt-4 flex-col text-[#2563EB]">
        <div className="flex flex-row items-center gap-3 text-lg">
          <span className="text-2xl">
            <icon.addIcon />
          </span>
          <a href="#" onClick={onClick} className="hover:underline">
            {createAction}
          </a>
        </div>
        <div className="flex flex-row items-center gap-3">
          <span className="text-2xl">
            <icon.rightArrow />
          </span>
          <button
            onClick={() => router.push(viewLink)}
            className="hover:underline text-blue-600 cursor-pointer"
            aria-label={`View ${viewAction}`}
          >
            {viewAction}
          </button>
        </div>
      </div>
    </div>
  )
}
