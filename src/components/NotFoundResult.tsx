import { MdErrorOutline } from 'react-icons/md'

const NotFoundResult = ({ text }: { text?: string }) => {
  return (
    <div className="h-50 grid place-content-center text-red-500">
      <div className="flex flex-col items-center gap-2">
        <MdErrorOutline className="size-12" />
        {text || ' Courses Not Found!'}
      </div>
    </div>
  )
}

export default NotFoundResult
