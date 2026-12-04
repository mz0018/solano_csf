export const SESSION_DURATION_ENV = () => {

    const sessionDurationSetOnEnv = Number(process.env.SESSION_DURATION)
    if (!Number.isFinite(sessionDurationSetOnEnv) || sessionDurationSetOnEnv <= 0) throw new Error('AUTH: Session Duration must be a positive number')
    
    return sessionDurationSetOnEnv
}