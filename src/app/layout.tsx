// // app/layout.tsx
// import { RouterProgress } from '@/components/RouteProgress'
// import { SidebarProvider } from '@/context/SidebarContext'
// import '@/styles/globals.css'
// import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import { AuthProvider } from '../context/AuthContext'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'Vectorasoft Boarding System',
//   description: 'Developer onboarding platform',
// }

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body className={inter.className} suppressHydrationWarning={true}>
//         <AuthProvider>
//           <SidebarProvider>
//             <RouterProgress />
//             <div className="min-h-screen bg-[#062D74]">{children}</div>
//           </SidebarProvider>
//         </AuthProvider>
//       </body>
//     </html>
//   )
// }

// // app/layout.tsx
// import ClientBoundary from '@/components/ClientBoundary'
// import { RouterProgress } from '@/components/RouteProgress'
// import { SidebarProvider } from '@/context/SidebarContext'
// import '@/styles/globals.css'
// import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import { AuthProvider } from '../context/AuthContext'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'Vectorasoft Boarding System',
//   description: 'Developer onboarding platform',
// }

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body className={inter.className} suppressHydrationWarning={true}>
//         <ClientBoundary>
//           <AuthProvider>
//             <SidebarProvider>
//               <RouterProgress />
//               <div className="min-h-screen bg-[#062D74]">{children}</div>
//             </SidebarProvider>
//           </AuthProvider>
//         </ClientBoundary>
//       </body>
//     </html>
//   )
// }

// app/layout.tsx
import ClientBoundary from '@/components/ClientBoundary'
import { RouterProgress } from '@/components/RouteProgress'
import { SidebarProvider } from '@/context/SidebarContext'
import '@/styles/globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { AuthProvider } from '../context/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Vectorasoft Boarding System',
  description: 'Developer onboarding platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning={true}>
        <ClientBoundary>
          <AuthProvider>
            <SidebarProvider>
              <RouterProgress />
              <div className="min-h-screen bg-[#062D74]">{children}</div>
            </SidebarProvider>
          </AuthProvider>
        </ClientBoundary>
      </body>
    </html>
  )
}
