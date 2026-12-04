export const getJwtExpiresIn = () => process.env.JWT_EXPIRES_IN

export const getAuthCookieMaxAge = () => {
    const maxAge = Number(process.env.AUTH_COOKIE_MAX_AGE_MS)

    if (!Number.isFinite(maxAge) || maxAge <= 0) {
        throw new Error('AUTH_COOKIE_MAX_AGE_MS must be a positive number')
    }

    return maxAge
}

export const SESSION_DURATION_ENV = () => {

    const sessionDurationSetOnEnv = Number(process.env.SESSION_DURATION)
    if (!Number.isFinite(sessionDurationSetOnEnv) || sessionDurationSetOnEnv <= 0) throw new Error('AUTH: Session Duration')
    
    return sessionDurationSetOnEnv
}