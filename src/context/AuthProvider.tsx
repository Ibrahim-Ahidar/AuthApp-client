import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'

type AuthState = {
  user: string
  roles: number[]
  accessToken: string
}

type AuthContextValue = {
  auth: AuthState
  setAuth: Dispatch<SetStateAction<AuthState>>
}

const defaultAuth: AuthState = {
  user: '',
  roles: [],
  accessToken: '',
}

export const AuthContext = createContext<AuthContextValue>({
  auth: defaultAuth,
  setAuth: () => {},
})

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [auth, setAuth] = useState<AuthState>(defaultAuth)

  return <AuthContext.Provider value={{ auth, setAuth }}>{children}</AuthContext.Provider>
}
