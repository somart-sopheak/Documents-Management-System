// // learning-path/preview/[slug]/page.tsx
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
// import { learningPathData, moduleData } from '@/data/SampleData'
// import { ContentBlock } from '@/utils/ModuleType'
// import { useRouter, useSearchParams } from 'next/navigation'
// import { Suspense, useEffect, useState } from 'react'

// type Path = {
//   id: number
//   title: string
//   create_date: string
//   last_modify: string
//   description: string
//   step: number[]
//   level: string
//   tag: string[]
//   assignee: string[]
//   category: string
//   status: number
// }

// type Module = {
//   id: number
//   name: string
//   category: string
//   status: number
//   create_date: string
//   tag: string[]
//   learning_path: number[]
//   description: string
//   last_modify: string
//   content: ContentBlock[]
// }

// // --- Main Page Component with Suspense ---
// export default function PreviewPage() {
//   return (
//     <Suspense fallback="Loading...">
//       <ClientContent />
//     </Suspense>
//   )
// }

// // --- Client-Side Only Component using useSearchParams ---
// function ClientContent() {
//   const searchParams = useSearchParams()
//   const id = searchParams.get('id')
//   const stepParam = searchParams.get('step') // e.g. "1,2,3"
//   const [learningPath, setLearningPath] = useState<Path | null>(null)
//   const [associatedModules, setAssociatedModules] = useState<Module[]>([])
//   const [selectedModule, setSelectedModule] = useState<Module | null>(null)
//   const router = useRouter()

//   useEffect(() => {
//     if (id) {
//       const foundPath = learningPathData.find((path) => path.id === parseInt(id))
//       if (foundPath) {
//         setLearningPath(foundPath)

//         // Parse step values
//         const stepIds = stepParam ? stepParam.split(',').map(Number) : []

//         // Get modules based on step IDs
//         const matchedModules = moduleData.filter((mod) => stepIds.includes(mod.id))

//         setAssociatedModules(matchedModules)
//         if (matchedModules.length > 0) {
//           setSelectedModule(matchedModules[0])
//         }
//       }
//     }
//   }, [id, stepParam])

//   // Scroll to top when selectedModule changes
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       const contentArea = document.querySelector('main.overflow-y-auto')
//       if (contentArea) {
//         contentArea.scrollTop = 0
//       }
//     }, 0)

//     return () => clearTimeout(timer)
//   }, [selectedModule])

//   if (!learningPath) {
//     return <div>Loading or Learning Path Not Found</div>
//   }

//   if (!selectedModule) {
//     return <div>No Module Selected</div>
//   }

//   const contentBlocks = selectedModule.content || []
//   const sections: { heading?: any; content: any[] }[] = []
//   let currentSection: { heading?: any; content: any[] } = { content: [] }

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
//     <div className="flex flex-col h-screen bg-white">
//       {/* Header - Sticky at top */}
//       <section className="sticky top-0 z-10 bg-blue-800 shadow-sm px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
//         <a
//           onClick={() => router.back()}
//           className="px-4 py-2 text-gray-400 hover:text-white font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
//           aria-label="Go back"
//         >
//           <icon.goBackIcon size={28} />
//         </a>
//         <h2 className="text-2xl md:text-3xl font-bold text-white text-center flex-1 tracking-tight">
//           {learningPath.title}
//         </h2>
//       </section>

//       {/* Main body with sidebar and scrollable content */}
//       <div className="flex flex-1 overflow-hidden">
//         {/* Sidebar - Fixed height, scrolls if needed */}
//         <div className="w-1/4 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
//           <h1 className="text-black text-2xl font-semibold mb-4">Modules</h1>
//           <div className="bg-gray-300 h-[1px] w-full mb-4"></div>
//           <div className="space-y-2">
//             {associatedModules.map((mod) => (
//               <div
//                 key={mod.id}
//                 className={`p-3 rounded-lg cursor-pointer transition-colors border border-gray-400 ${
//                   selectedModule?.id === mod.id ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-200'
//                 }`}
//                 onClick={() => setSelectedModule(mod)}
//               >
//                 <h3 className="font-medium text-black">{mod.name}</h3>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Scrollable Content Area */}
//         <main className="flex-1 overflow-y-auto px-6 py-8 bg-white custom-scrollbar">
//           {sections.length === 0 ? (
//             <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
//               <svg
//                 className="w-20 h-20 mb-6 text-gray-400"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                 />
//               </svg>
//               <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Content Available</h3>
//               <p className="text-gray-500 text-base max-w-md text-center">
//                 "There’s nothing to display here yet. Try another module or check back later!"
//               </p>
//             </div>
//           ) : (
//             <div className="max-w-4xl mx-auto w-full px-4 space-y-5">
//               {sections.map((section, index) => (
//                 <div
//                   key={index}
//                   className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
//                 >
//                   {/* Section Heading */}
//                   {section.heading && <HeaderRenderer block={section.heading} />}

//                   {/* Section Content Blocks */}
//                   <div className="prose prose-lg max-w-none">
//                     {section.content.map((block, idx) => {
//                       switch (block.type) {
//                         case 'header':
//                           return <HeaderRenderer key={idx} block={block} />
//                         case 'paragraph':
//                           return <ParagraphRenderer key={idx} block={block} />
//                         case 'list':
//                           return <ListRenderer key={idx} block={block} />
//                         case 'code':
//                           return <CodeRenderer key={idx} block={block} />
//                         case 'mcq':
//                           return <MCQRenderer key={idx} block={block} />
//                         case 'true_false':
//                           return <TrueFalseRenderer key={idx} block={block} />
//                         case 'code_question':
//                           return <CodeQuestionRenderer key={idx} block={block} />
//                         case 'table':
//                           return <TableRenderer key={idx} block={block} />
//                         default:
//                           return null
//                       }
//                     })}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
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
import { learningPathData, moduleData } from '@/data/SampleData'
import { ContentBlock, Course, HeaderBlock } from '@/utils/ModuleType'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'

type Path = {
  id: number
  slug: string
  title: string
  create_date: string
  last_modify: string
  description: string
  step: number[]
  level: string
  tag: string[]
  assignee: string[]
  category: string
  status: number
}

// type Module = {
//   id: number
//   name: string
//   category: string
//   status: number
//   create_date: string
//   tag: string[]
//   learning_path: number[]
//   description: string
//   last_modify: string
//   content: ContentBlock[]
// }

export default function PreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <p className="text-gray-600 text-lg">Loading Learning Path Preview...</p>
        </div>
      }
    >
      <ClientContent />
    </Suspense>
  )
}

function ClientContent() {
  const { slug } = useParams() // Get slug from dynamic route
  const searchParams = useSearchParams()
  const stepParam = searchParams.get('step') // Get step from query params
  const idParam = searchParams.get('id') // Fallback for old URL format
  const [learningPath, setLearningPath] = useState<Path | null>(null)
  const [associatedModules, setAssociatedModules] = useState<Course[]>([])
  const [selectedModule, setSelectedModule] = useState<Course | null>(null)
  const router = useRouter()

  useEffect(() => {
    console.log('Slug:', slug)
    console.log('Step Param:', stepParam)
    console.log('ID Param:', idParam)
    console.log('Learning Path Data:', learningPathData)
    console.log('Module Data:', moduleData)

    if (slug) {
      const foundPath = learningPathData.find((path) => path.slug === slug)
      console.log('Found Path:', foundPath)

      if (foundPath) {
        setLearningPath(foundPath)
        const stepIds = stepParam
          ? stepParam
              .split(',')
              .map(Number)
              .filter((num) => !isNaN(num))
          : []
        console.log('Step IDs:', stepIds)

        const matchedModules = moduleData.filter((mod) => stepIds.includes(mod.id))
        console.log('Matched Modules:', matchedModules)

        setAssociatedModules(matchedModules)
        if (matchedModules.length > 0) {
          setSelectedModule(matchedModules[0])
        } else {
          console.log('No modules matched for step IDs')
        }
      } else {
        console.log('No learning path found for slug:', slug)
      }
    } else {
      console.log('Missing slug')
    }
  }, [slug, stepParam])

  useEffect(() => {
    const timer = setTimeout(() => {
      const contentArea = document.querySelector('main.overflow-y-auto')
      if (contentArea) {
        contentArea.scrollTop = 0
      }
    }, 0)
    return () => clearTimeout(timer)
  }, [selectedModule])

  if (!learningPath) {
    return <div>Loading or Learning Path Not Found (Check Console for Details)</div>
  }

  if (!selectedModule) {
    return <div>No Module Selected (Check Console for Details)</div>
  }

  const contentBlocks = selectedModule.content || []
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
    <div className="flex flex-col h-screen bg-white">
      <section className="sticky top-0 z-10 bg-blue-800 shadow-sm px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between">
        <a
          onClick={() => router.back()}
          className="px-4 py-2 text-gray-400 hover:text-white font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Go back"
        >
          <icon.goBackIcon size={28} />
        </a>
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center flex-1 tracking-tight">
          {learningPath.title}
        </h2>
      </section>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/4 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
          <h1 className="text-black text-2xl font-semibold mb-4">Modules</h1>
          <div className="bg-gray-300 h-[1px] w-full mb-4"></div>
          <div className="space-y-2">
            {associatedModules.map((mod) => (
              <div
                key={mod.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors border border-gray-400 ${
                  selectedModule?.id === mod.id ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-200'
                }`}
                onClick={() => setSelectedModule(mod)}
              >
                <h3 className="font-medium text-black">{mod.title}</h3>
              </div>
            ))}
          </div>
        </div>
        <main className="flex-1 overflow-y-auto px-6 py-8 bg-white custom-scrollbar">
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
                "There’s nothing to display here yet. Try another module or check back later!"
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full px-4 space-y-5">
              {sections.map((section, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
                >
                  {section.heading && <HeaderRenderer block={section.heading} />}
                  <div className="prose prose-lg max-w-none">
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
                          return <TableRenderer key={idx} block={block} />
                        default:
                          return null
                      }
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export const dynamic = 'force-dynamic'
