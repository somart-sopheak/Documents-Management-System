// context/AuthContext.tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST',
}

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string // Optional avatar field
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => false,
  logout: () => {},
  isLoading: true,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Mock users data
  const mockUsers = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      password: '1',
      role: 'ADMIN',
    },
    {
      id: '2',
      name: 'Developer User',
      email: 'user@example.com',
      password: '1',
      role: 'USER',
    },
  ]

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        // Validate user data (basic check)
        if (parsedUser.id && parsedUser.email && parsedUser.name && parsedUser.role) {
          setUser(parsedUser)
        }
      } catch (error) {
        console.error('Failed to parse stored user:', error)
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string) => {
    const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const userData = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role as UserRole,
      }
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

// // context/AuthContext.tsx
// 'use client'

// import { useRouter } from 'next/navigation'
// import { createContext, useContext, useEffect, useState } from 'react'

// export enum UserRole {
//   ADMIN = 'ADMIN',
//   USER = 'USER',
//   GUEST = 'GUEST',
// }

// export type User = {
//   id: string
//   name: string
//   email: string
//   role: UserRole
//   avatar?: string
// }

// type AuthContextType = {
//   user: User | null
//   login: (email: string, password: string) => Promise<boolean>
//   logout: () => Promise<void>
//   isLoading: boolean
// }

// const AuthContext = createContext<AuthContextType>({
//   user: null,
//   login: () => Promise.resolve(false),
//   logout: () => Promise.resolve(),
//   isLoading: true,
// })

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null)
//   const [isLoading, setIsLoading] = useState(true)
//   const router = useRouter()

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const response = await fetch('/api/session')
//         if (response.ok) {
//           setUser(await response.json())
//         }
//       } catch (error) {
//         console.error('Auth check failed:', error)
//       } finally {
//         setIsLoading(false)
//       }
//     }
//     checkAuth()
//   }, [])

//   const login = async (email: string, password: string) => {
//     try {
//       const response = await fetch('/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       })

//       if (response.ok) {
//         const userData = await response.json()
//         setUser(userData)
//         return true
//       }
//       return false
//     } catch (error) {
//       console.error('Login failed:', error)
//       return false
//     }
//   }

//   const logout = async () => {
//     try {
//       await fetch('/api/logout', { method: 'POST' })
//       setUser(null)
//       router.push('/login')
//     } catch (error) {
//       console.error('Logout failed:', error)
//     }
//   }

//   return (
//     <AuthContext.Provider value={{ user, login, logout, isLoading }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)
