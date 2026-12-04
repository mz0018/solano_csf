
import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'
import ErrorController from '../controllers/ErrorController.js'
import { SESSION_DURATION_ENV } from '../config/auth.js'

export const authorizeViaCookie = async (req, res, next) => {
    try {
        // 1. Get the authentication cookie
        const token = req.cookies?.authToken
        if (!token) throw new ErrorController('Unauthorized', 401)

        // 2. Verify the JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded.id || !decoded.sessionId) {
            throw new ErrorController('Invalid token payload', 401)
        }

        // 3. Find the user and validate the session
        const now = new Date()

        const user = await User.findOneAndUpdate(
            {
                _id: decoded.id,
                status: 'active',
                activeSessionId: decoded.sessionId,
                sessionExpiresAt: { $gt: now }
            },
            {
                $set: {
                    sessionExpiresAt: new Date(now.getTime() + SESSION_DURATION_ENV())
                }
            },
            {
                returnDocument: 'after',
                projection: { password: 0 }
            }
        )

        if (!user) {
            throw new ErrorController('Session expired or invalidated', 401)
        }

        // 4. Generate a new JWT
        const newToken = jwt.sign(
            {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                role: user.role,
                officeCode: user.officeCode,
                sessionId: decoded.sessionId
            },
            process.env.JWT_SECRET,
            { expiresIn: Math.ceil(SESSION_DURATION_ENV()/1000) }
        )

        // 5. Update the authentication cookie
        res.cookie('authToken', newToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: SESSION_DURATION_ENV(),
            path: '/'
        })

        // 6. Attach the user to the request
        req.user = user
        req.user_id = user._id

        next()

    } catch (error) {
        if (error.statusCode === 401) {
            console.log(`Authentication ended: ${error.message}`)
        } else {
            console.error('Authorize Via Cookie Error:', error)
        }

        next(error)
    }
}

export const verifyToken = async (token) => {
    if (!token) throw new ErrorController('Unauthorized', 401)

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findOne({
        _id: decoded.id,
        status: 'active',
        activeSessionId: decoded.sessionId,
        sessionExpiresAt: { $gt: new Date() }
    }).select('-password')

    if (!user) {
        throw new ErrorController('Session expired or invalidated', 401)
    }

    return decoded
}
