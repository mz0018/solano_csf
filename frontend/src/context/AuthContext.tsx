import { useRef } from 'react'
// import { useQueryClient } from '@tanstack/react-query'
import { AuthorizeContext } from '../hooks/useAuthorize'
import { useMutateSignOutHook } from '../hooks/auth/auth.useMutateSignOutHook'
import { useQueryVerifySessionHook } from '../hooks/auth/auth.useQueryVerifySessionHook'

import type { ReactNode } from 'react'
import type { AuthorizeUser } from '../types/AuthorizeTypes'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // const queryClient = useQueryClient()

  const { data: verifySessionData, refetch: refetchSession, isLoading: loadingSession, isError: verifySessionError } = useQueryVerifySessionHook()
  const { mutateAsync: signOutRequest } = useMutateSignOutHook()

  const logoutAlerted = useRef(false)
  const hadAuthenticatedSession = useRef(false)
  const user: AuthorizeUser | null = verifySessionError ? null : verifySessionData?.user ?? null

  const verifyAuth = async () => {
    const result = await refetchSession()

    if (result.data?.user && !result.isError) {
      hadAuthenticatedSession.current = true
      logoutAlerted.current = false
    }
  }

  const signOut = async () => {
    await signOutRequest()
    hadAuthenticatedSession.current = false
  }

  // useEffect(() => {
  //   if (user) {
  //     hadAuthenticatedSession.current = true
  //     logoutAlerted.current = false
  //     return
  //   }

  //   if (loadingSession || !hadAuthenticatedSession.current || verifySessionData !== null || logoutAlerted.current) {
  //     return
  //   }

  //   logoutAlerted.current = true
  //   hadAuthenticatedSession.current = false

  //   // signOut();

  // }, [user, verifySessionData, loadingSession, queryClient, signOutRequest ])

  return (
    <AuthorizeContext.Provider value={{ user, loading: loadingSession, verifyAuth, signOut }}>
      {children}
    </AuthorizeContext.Provider>
  )
}