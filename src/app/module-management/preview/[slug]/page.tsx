// 'use client'

// import { icon } from '@/components/Icon'
// import {
//   CodeQuestionRenderer,
//   CodeRenderer,
//   HeaderRenderer,
//   ListRenderer,
//   MCQRenderer,
//   ParagraphRenderer,
//   TableRenderer,
//   TrueFalseRenderer,
// } from '@/components/ModuleComponent'
// import { ContentBlock, HeaderBlock } from '@/utils/ModuleType'
// import { useRouter } from 'next/navigation'
// import { use, useEffect, useState } from 'react'

// type ModulePreviewPageProps = {
//   params: Promise<{ slug: string }>
// }

// // Custom titles (optional overrides)
// const MODULE_TITLES: Record<string, string> = {
//   python_for_data_science: 'Python for Data Science',
//   // Add more as needed
// }

// // Slug to title converter
// const slugToTitle = (slug: string): string => {
//   return slug.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())
// }

// // Type for the DMX file structure
// type DMXModule = {
//   name: string
//   file: string // URL to the DMX file
//   content?: ContentBlock[] // This will be populated after parsing
// }

// // Type for the parsed DMX content
// type ParsedDMXContent = {
//   name: string
//   content: ContentBlock[]
// }

// export default function PreviewPage({ params }: ModulePreviewPageProps) {
//   const { slug } = use(params)
//   const [course, setCourse] = useState<DMXModule | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const router = useRouter()

//   useEffect(() => {
//     async function loadModule() {
//       try {
//         // First, fetch the module metadata to get the DMX file URL
//         // Replace this with your actual API call or data fetching method
//         const modulesResponse = await fetch('/api/modules')
//         const modulesData: DMXModule[] = await modulesResponse.json()

//         const foundModule = modulesData.find(
//           (mod) => mod.name.toLowerCase().replace(/ /g, '_') === slug
//         )

//         if (!foundModule) {
//           setError(`Module not found for slug: ${slug}`)
//           setLoading(false)
//           return
//         }

//         // Now fetch and parse the DMX file
//         const dmxResponse = await fetch(foundModule.file)
//         const dmxContent: ParsedDMXContent = await dmxResponse.json()

//         // Combine the module metadata with the parsed content
//         const fullModule = {
//           ...foundModule,
//           content: dmxContent.content || [],
//         }

//         setCourse(fullModule)
//       } catch (err) {
//         setError('Failed to load module content')
//         console.error('Error loading module:', err)
//       } finally {
//         setLoading(false)
//       }
//     }

//     loadModule()
//   }, [slug])

//   // If loading, show loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading module content...</p>
//         </div>
//       </div>
//     )
//   }

//   // If error, show error state
//   if (error || !course) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center p-6 bg-white rounded shadow max-w-md mx-auto">
//           <h2 className="text-xl font-semibold text-red-600 mb-2">Error Loading Module</h2>
//           <p className="text-gray-600">{error || 'Unknown error occurred'}</p>
//           <button
//             onClick={() => router.back()}
//             className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     )
//   }

//   const contentBlocks = course.content || []
//   const title = MODULE_TITLES[slug] || slugToTitle(slug)

//   // Group blocks by H1 headers to create logical sections
//   const sections: { heading?: HeaderBlock; content: ContentBlock[] }[] = []
//   let currentSection: { heading?: HeaderBlock; content: ContentBlock[] } = { content: [] }

//   for (const block of contentBlocks) {
//     if (block.type === 'header' && block.level === 1) {
//       if (currentSection.heading || currentSection.content.length > 0) {
//         sections.push(currentSection)
//       }
//       currentSection = { heading: block, content: [] }
//     } else {
//       currentSection.content.push(block)
//     }
//   }

//   if (currentSection.heading || currentSection.content.length > 0) {
//     sections.push(currentSection)
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 overflow-auto custom-scrollbar flex flex-col">
//       {/* Module Title */}
//       <section className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
//         <a
//           onClick={() => router.back()}
//           className="px-4 py-2 text-blue-800 font-semibold hover:bg-blue-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
//           aria-label="Go back"
//         >
//           <icon.goBackIcon size={28} />
//         </a>
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center flex-1 tracking-tight">
//           {title}
//         </h2>
//       </section>

//       {/* Content or No Content UI */}
//       <main className="flex-1 flex flex-col px-6 py-8 md:px-12 lg:px-24">
//         {sections.length === 0 ? (
//           <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
//             <svg
//               className="w-20 h-20 mb-6 text-gray-400"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//               />
//             </svg>
//             <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Content Available</h3>
//             <p className="text-gray-500 text-base max-w-md text-center">
//               There's nothing to display here yet. Try another module or check back later!
//             </p>
//           </div>
//         ) : (
//           <div className="max-w-4xl mx-auto w-full">
//             {sections.map((section, index) => (
//               <div key={index}>
//                 <section className="mb-8">
//                   {section.heading && <HeaderRenderer block={section.heading} />}
//                   {section.content.map((block, idx) => {
//                     switch (block.type) {
//                       case 'header':
//                         return <HeaderRenderer key={idx} block={block} />
//                       case 'paragraph':
//                         return <ParagraphRenderer key={idx} block={block} />
//                       case 'list':
//                         return <ListRenderer key={idx} block={block} />
//                       case 'code':
//                         return <CodeRenderer key={idx} block={block} />
//                       case 'mcq':
//                         return <MCQRenderer key={idx} block={block} />
//                       case 'true_false':
//                         return <TrueFalseRenderer key={idx} block={block} />
//                       case 'code_question':
//                         return <CodeQuestionRenderer key={idx} block={block} />
//                       case 'table':
//                         return <TableRenderer block={block} />
//                       default:
//                         return null
//                     }
//                   })}
//                 </section>
//                 {index < sections.length - 1 && <hr className="my-3 border-gray-300" />}
//               </div>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   )
// }

'use client'

import { icon } from '@/components/Icon'
import {
  CodeQuestionRenderer,
  CodeRenderer,
  HeaderRenderer,
  ListRenderer,
  MCQRenderer,
  ParagraphRenderer,
  TableRenderer,
  TrueFalseRenderer,
} from '@/components/ModuleComponent'
import { parseDMX } from '@/utils/dmxParser'
import { ContentBlock, HeaderBlock } from '@/utils/ModuleType'
import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'

type ModulePreviewPageProps = {
  params: Promise<{ slug: string }>
}

const MODULE_TITLES: Record<string, string> = {
  python_for_data_science: 'Python for Data Science',
  sample: 'Sample Module',
}

const slugToTitle = (slug: string): string => {
  return slug.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())
}

type DMXModule = {
  name: string
  file: string
  content?: ContentBlock[]
}

export default function PreviewPage({ params }: ModulePreviewPageProps) {
  const { slug } = use(params)
  const [course, setCourse] = useState<DMXModule | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    async function loadSampleModule() {
      try {
        const response = await fetch('/data/CourseSample.dmx')
        if (!response.ok) throw new Error('Failed to load sample file')

        const dmxContent = await response.text()
        const parsedContent = parseDMX(dmxContent)

        setCourse({
          name: 'Sample Module',
          file: '/data/CourseSample.dmx',
          content: parsedContent,
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load sample module')
      } finally {
        setLoading(false)
      }
    }

    loadSampleModule()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading module content...</p>
        </div>
      </div>
    )
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-6 bg-white rounded shadow max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-red-600 mb-2">Error Loading Module</h2>
          <p className="text-gray-600">{error || 'Unknown error occurred'}</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const contentBlocks = course.content || []
  const title = MODULE_TITLES[slug] || slugToTitle(slug)

  const sections: { heading?: HeaderBlock; content: ContentBlock[] }[] = []
  let currentSection: { heading?: HeaderBlock; content: ContentBlock[] } = { content: [] }

  for (const block of contentBlocks) {
    if (block.type === 'header' && block.level === 1) {
      if (currentSection.heading || currentSection.content.length > 0) {
        sections.push(currentSection)
      }
      currentSection = { heading: block, content: [] }
    } else {
      currentSection.content.push(block)
    }
  }

  if (currentSection.heading || currentSection.content.length > 0) {
    sections.push(currentSection)
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-auto custom-scrollbar flex flex-col">
      <section className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
        <a
          onClick={() => router.back()}
          className="px-4 py-2 text-blue-800 font-semibold hover:bg-blue-50 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Go back"
        >
          <icon.goBackIcon size={28} />
        </a>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center flex-1 tracking-tight">
          {title}
        </h2>
      </section>

      <main className="flex-1 flex flex-col px-6 py-8 md:px-12 lg:px-24">
        {sections.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
            <svg
              className="w-20 h-20 mb-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Content Available</h3>
            <p className="text-gray-500 text-base max-w-md text-center">
              There's nothing to display here yet. Try another module or check back later!
            </p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto w-full">
            {sections.map((section, index) => (
              <div key={index}>
                <section className="mb-8">
                  {section.heading && <HeaderRenderer block={section.heading} />}
                  {section.content.map((block, idx) => {
                    switch (block.type) {
                      case 'header':
                        return <HeaderRenderer key={idx} block={block} />
                      case 'paragraph':
                        return <ParagraphRenderer key={idx} block={block} />
                      case 'list':
                        return <ListRenderer key={idx} block={block} />
                      case 'code':
                        return <CodeRenderer key={idx} block={block} />
                      case 'mcq':
                        return <MCQRenderer key={idx} block={block} />
                      case 'true_false':
                        return <TrueFalseRenderer key={idx} block={block} />
                      case 'code_question':
                        return <CodeQuestionRenderer key={idx} block={block} />
                      case 'table':
                        return <TableRenderer block={block} />
                      default:
                        return null
                    }
                  })}
                </section>
                {index < sections.length - 1 && <hr className="my-3 border-gray-300" />}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
