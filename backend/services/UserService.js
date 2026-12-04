import User from '../models/user.model.js'
import Office from '../models/office.model.js'
import Notification from '../models/notification.model.js'
import argon2 from 'argon2'
import jwt from 'jsonwebtoken'
import ErrorController from '../controllers/ErrorController.js'
import { recordFailedSigninAttempt } from '../middleware/signinRateLimiter.js'
import { SESSION_DURATION_ENV } from '../config/auth.js'
import { randomUUID } from 'node:crypto'

class UserService {
    
    verifyUser(user) {
        return { user }
    }

    async signupUser(userData) {
        
        const existingUser = await User.findOne({ userName: userData.userName })

        if (existingUser) {
            throw new ErrorController('Username already taken', 409)
        }

        // Validate that the office code exists
        const office = await Office.findOne({ code: userData.officeCode })
        if (!office) {
            throw new ErrorController('Invalid office code', 400)
        }

        // Validate that the role is one of the allowed roles
        const validRoles = ['office_admin', 'hr_admin', 'super_admin', 'head_office_admin']
        if (!validRoles.includes(userData.role)) {
            throw new ErrorController('Invalid role', 400)
        }

        const hashedPassword = await argon2.hash(userData.password)

        const newUser = await User.create({
            ...userData,
            password: hashedPassword,
            status: 'active'
        })

        return {
            // id: newUser._id,
            // userName: newUser.userName,
            message: `Account for ${newUser.userName} created successfully!`,
        }
        
    }

    async signinUser(credentials) {
        const { userName, password } = credentials

        const user = await User.findOne({ userName })

        if (!user) {
            recordFailedSigninAttempt(credentials.req)
            throw new ErrorController('Invalid username or password', 401)
        }

        if (user.status === 'inactive') {
            recordFailedSigninAttempt(credentials.req)
            await this.recordLogin(user, credentials.req, false)
            throw new ErrorController('Invalid username or password', 423)
        }

        const isPasswordValid = await argon2.verify(user.password, password)

        if (!isPasswordValid) {
            recordFailedSigninAttempt(credentials.req)
            await this.recordLogin(user, credentials.req, false)
            throw new ErrorController('Invalid username or password', 401)
        }

        if (user.tokenVersion > 0) {
            throw new ErrorController('You are already logged in on another device', 409)
        }

        user.tokenVersion += 1
        await user.save()

        await this.recordLogin(user, credentials.req, true)

        const token = jwt.sign(
            { 
                id: user._id, 
                firstName: user.firstName, 
                lastName: user.lastName, 
                userName: user.userName, 
                role: user.role, 
                officeCode: user.officeCode, 
                tokenVersion: user.tokenVersion 
            },
            process.env.JWT_SECRET,
            { expiresIn: Math.ceil(SESSION_DURATION_ENV()/1000) }
        )

        return token
    }

    async refactorSignInUserService(credentials) {
        const { userName, password } = credentials

        //1. Find the User
        const user = await User.findOne({ userName })
        if (!user) throw new ErrorController('Invalid username or password', 401)

        //2. Verify password using argon2
        const isPasswordValid = await argon2.verify(user.password, password)
        if (!isPasswordValid) throw new ErrorController('Invalid username or password', 401)

        //3. check whether the account is active
        const isAccountStatus = user.status
        if (isAccountStatus !== 'active') throw new ErrorController('Invalid username or password', 423)

        //4. check whether an existing session is still valid
        const now = new Date()
        const isSessionValid = user.activeSessionId && user.sessionExpiresAt && user.sessionExpiresAt > now
        if (isSessionValid) throw new ErrorController('You are already logged in on another device', 409)

        //5. Generate a unique session ID
        const generatedSessionId = randomUUID()
        const sessionWillExpireAt = new Date(now.getTime() + SESSION_DURATION_ENV())

        //6. Save the session in mongoDB
        const activeUser = await User.findOneAndUpdate(
            //first parameter (Filter)
            {
                _id: user._id,
                status: 'active',
                $or: [
                    //at least ONE of these conditions must be true
                    { activeSessionId: null },
                    { sessionExpiresAt: null },
                    { sessionExpiresAt: { $lte: now } },
                ]
            },
            //second parameter (Update the user)
            {
                $set: {
                    activeSessionId: generatedSessionId,
                    sessionExpiresAt: sessionWillExpireAt
                }
            },
            //third parameter (return the new user document instead of the old one)
            { returnDocument: 'after' }
        )

        if (!activeUser) throw new ErrorController('You are already logged in on another device', 409)

        //7. Generate the JWT.
        const token = jwt.sign(
            {
                id: activeUser._id,
                userName: activeUser.userName,
                firstName: activeUser.firstName,
                lastName: activeUser.lastName,
                role: activeUser.role,
                officeCode: activeUser.officeCode,
                sessionId: generatedSessionId,
            },
            process.env.JWT_SECRET,
            { expiresIn: Math.ceil(SESSION_DURATION_ENV()/1000) }
        )

        return { 
            token, 
            userName: activeUser.userName, 
            role: activeUser.role, 
            officeCode: activeUser.officeCode,
        } 
    }

    async refactorSignoutUser(req) {
        const token = req.cookies.authToken

        if (!token) throw new ErrorController('Unauthorized: No token provided', 401)

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)

        const { id, sessionId } = decodedToken

        const signOutUser = await User.findOneAndUpdate(
            {
                _id: id,
                activeSessionId: sessionId
            },
            {
                $set: {
                    activeSessionId: null,
                    sessionExpiresAt: null,
                }
            },
            { returnDocument: 'after' }
        )

        if (!signOutUser) throw new ErrorController('Session is already invalid or expired', 401)
        return { message: 'Successful logged out' }
    }

    async signoutUser(req) {
        const token = req.cookies.authToken

        console.log('Fetch token 200: ', token)

        if (!token) {
            console.log('Token not found')
            return
        }

        const decoded = jwt.decode(token)

        if (!decoded || !decoded.id) {
            return
        }
        
        const user = await User.findById(decoded.id)

        if (user && (decoded.tokenVersion || 0) === (user.tokenVersion || 0)) {
            user.tokenVersion = 0
            await user.save()
        }
        
    }

    async recordLogin(user, req, success) {
        const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown'
        const userAgent = req.headers['user-agent'] || 'unknown'
        
        user.loginHistory.push({
            ip,
            userAgent,
            loginAt: new Date(),
            success
        })
        
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        user.loginHistory = user.loginHistory.filter(h => h.loginAt > thirtyDaysAgo)
        
        await user.save()
    }

    async changePassword(userId, currentPassword, newPassword) {
        const user = await User.findById(userId)
        if (!user) throw new ErrorController('User not found', 404)

        // const lastChanged = user.passwordChangedAt || user.createdAt
        // const daysSinceChange = (Date.now() - lastChanged.getTime()) / (1000 * 60 * 60 * 24)
        // if (daysSinceChange < 60) {
        //     const remaining = Math.ceil(60 - daysSinceChange)
        //     throw new ErrorController(`Password can only be changed once every 60 days. Try again in ${remaining} day${remaining > 1 ? 's' : ''}.`, 400)
        // }

        const isValid = await argon2.verify(user.password, currentPassword)
        if (!isValid) throw new ErrorController('Current password is incorrect', 401)

        const hashedPassword = await argon2.hash(newPassword)
        user.password = hashedPassword
        user.passwordChangedAt = new Date()
        user.tokenVersion = 0
        user.loginHistory = []
        
        await user.save()
        return { message: 'Password changed successfully. Please log in again.' }
    }

    async getLoginHistory(userId, page = 1, limit = 10) {
        const user = await User.findById(userId).select('loginHistory')
        if (!user) throw new ErrorController('User not found', 404)
        
        const sorted = user.loginHistory
            .sort((a, b) => b.loginAt - a.loginAt)
            .map(h => ({ ip: h.ip, userAgent: h.userAgent, loginAt: h.loginAt, success: h.success }))
        
        const total = sorted.length
        const totalPages = Math.ceil(total / limit)
        const start = (page - 1) * limit
        const history = sorted.slice(start, start + limit)
        
        return { history, total, totalPages, page }
    }

    async getNotifications(userId) {
        const notifications = await Notification.find({ clientId: userId })
            .select('_id type content createdAt')
            .sort({ createdAt: -1 })
            .lean()

        return { notifications }
    }

    async resetTokenVersionService(userId) {
        console.log(`User Service reset token version to 0 ${userId}`)
        const user = await User.findById(userId).select(' _id firstName lastName tokenVersion ')

        if (!user) {
            console.log('No user found!')
            return null
        }
        user.tokenVersion = 0
        await user.save()
    }

}

export default new UserService()