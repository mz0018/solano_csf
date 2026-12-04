import { AuthorizeContext } from '../hooks/useAuthorize'
import { useMutateSignOutHook } from '../hooks/auth/auth.useMutateSignOutHook'
import { useQueryVerifySessionHook } from '../hooks/auth/auth.useQueryVerifySessionHook'

import type { ReactNode } from 'react'
import type { AuthorizeUser } from '../types/AuthorizeTypes'

export const AuthProvider = ({ children }: { children: ReactNode }) => {

  const { data: verifySessionData, refetch: refetchSession, isLoading: loadingSession, isError: verifySessionError } = useQueryVerifySessionHook()
  const { mutateAsync: signOutRequest } = useMutateSignOutHook()

  const user: AuthorizeUser | null = verifySessionError ? null : verifySessionData?.user ?? null

  const verifyAuth = async () => {
    await refetchSession()
  }

  const signOut = async () => {
    await signOutRequest()
  }

  return (
    <AuthorizeContext.Provider value={{ user, loading: loadingSession, verifyAuth, signOut }}>
      {children}
    </AuthorizeContext.Provider>
  )
}