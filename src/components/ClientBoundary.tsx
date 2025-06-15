// components/ClientBoundary.tsx
'use client'

import { ReactNode, Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

function ErrorFallback({ error }: { error: Error }) {
  return (
    <div role="alert" className="p-4 bg-red-100 text-red-700">
      <p>Something went wrong:</p>
      <pre className="mt-2 text-sm">{error.message}</pre>
    </div>
  )
}

export default function ClientBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense
        fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}
      >
        {children}
      </Suspense>
    </ErrorBoundary>
  )
}
