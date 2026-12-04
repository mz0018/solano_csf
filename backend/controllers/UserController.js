import jwt from 'jsonwebtoken'
import UserService from '../services/UserService.js'
import { getAuthCookieMaxAge, SESSION_DURATION_ENV } from '../config/auth.js'
class UserController {

    verifyUser = async (req, res, next) => {
        try {
            const result = UserService.verifyUser(req.user)
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    signupUser = async (req, res, next) => {
        try {
            const userData = req.body

            const result = await UserService.signupUser(userData)

            res.status(201).json(result)

        } catch (error) {
            next(error)
        }
    }

    signinUser = async (req, res, next) => {
        try {
            const credentials = req.body

            const token = await UserService.signinUser({ ...credentials, req })

            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            res.cookie('authToken', token, {
                httpOnly: true, // Set to true in production with HTTPS
                secure: false,
                sameSite: 'Lax',
                maxAge: getAuthCookieMaxAge(),
                path: '/'
            })

            res.status(200).json({
                message: 'Successfully signed in!',
                // token,
                user: credentials.userName,
                role: decoded.role,
                officeCode: decoded.officeCode
            })
            
        } catch (error) {
            next(error)
        }
    }

    refactorSignInUser = async (req, res, next) => {
        try {
            // 1. receive credentials from frontend
            const credentials = req.body;

            // 2. call signin service and receive the token
            const result = await UserService.refactorSignInUserService(credentials)

            // 3. extract returned values
            const { token, userName, role, officeCode } = result

            // 4. set authentication cookie
            res.cookie('authToken', token, {
                httpOnly: true,
                secure: false,
                sameSite: 'Lax',
                maxAge: SESSION_DURATION_ENV(),
                path: '/'
            })

            // 5. send successful response
            return res.status(200).json({
                message: 'Sign-in successful',
                userName,
                role,
                officeCode
            })

        } catch (error) {
            next(error)
        }
    }

    refactorSignoutUser = async (req, res, next) => {
        try {
            await UserService.refactorSignoutUser(req)
            res.clearCookie('authToken', { path: '/' })
            res.status(200).json({ message: 'Logout successful' })
        } catch (error) {
            next(error)
        }
    }

    signoutUser = async (req, res, next) => {
        try {
            await UserService.signoutUser(req)
            res.clearCookie('authToken', { path: '/' })
            res.status(200).json({ message: 'Logout successful' })
        } catch (error) {
            next(error)
        }
    }

    changePassword = async (req, res, next) => {
        try {
            const { currentPassword, newPassword } = req.body
            const userId = req.user.id 
            
            const result = await UserService.changePassword(userId, currentPassword, newPassword)
            
            res.clearCookie('authToken', { path: '/' })
            
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    getLoginHistory = async (req, res, next) => {
        try {
            const userId = req.user.id
            const page = parseInt(req.query.page) || 1
            const limit = parseInt(req.query.limit) || 5
            const result = await UserService.getLoginHistory(userId, page, limit)
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    getNotifications = async (req, res, next) => {
        try {
            const result = await UserService.getNotifications(req.user.id)
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    resetTokenVersion = async (userId) => {
        console.log(`Auto logout: user _id ${userId}`)
        return UserService.resetTokenVersionService(userId)
    }

}

export default new UserController()