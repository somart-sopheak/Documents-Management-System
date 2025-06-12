import Link from 'next/link'

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row ">
      <aside className="w-full md:w-64 bg-gray-100 p-4 shadow md:h-screen border-r border-gray-300">
        <div className="mb-4 border-b border-gray-300 pb-4">
          <h2 className="text-xl font-semibold text-gray-600">Content</h2>
          <p className="text-sm text-gray-500">Navigate through the document</p>
        </div>

        <ul className="flex flex-col gap-2">
          <Link href="#" className="">
            <div className="w-full text-blue-500 border border-blue-500 py-1 px-3  rounded bg-blue-300/50">
              1. Link 1
            </div>
          </Link>
          <Link href="#" className="">
            <div className="w-full text-blue-500 py-1 px-3  rounded">2. Link 1</div>
          </Link>
          <Link href="#" className="">
            <div className="w-full text-blue-500 py-1 px-3  rounded ">3. Link 1</div>
          </Link>
        </ul>
      </aside>
      <main className="flex-1 p-6 bg-white text-black">
        <h1 className="text-2xl font-bold mb-4">Main Content</h1>
      </main>
    </div>
  )
}
