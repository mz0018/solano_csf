import express from 'express'
import UserController from '../controllers/UserController.js'

import { signupSchema, changePasswordSchema } from '../schemas/user.schema.js'
import { validate } from '../middleware/validate.js'
import { authorizeViaCookie } from '../middleware/authorizeViaCookie.js'
import { authorizeViaRole } from '../middleware/authorizeViaRole.js'
import { signinRateLimiter } from '../middleware/signinRateLimiter.js'
import { signupRateLimiter } from '../middleware/signupRateLimiter.js'
import { changePasswordRateLimiter } from '../middleware/changePasswordLimiter.js'

const router = express.Router()

router.get('/verify', authorizeViaCookie, UserController.verifyUser)

// router.post('/signup', authorizeViaCookie, authorizeViaRole('super_admin'), validate(signupSchema), signupRateLimiter, UserController.signupUser) //Original Route
router.post('/signup', validate(signupSchema), signupRateLimiter, UserController.signupUser) //For postman testing creating admin account

// router.post('/signin', signinRateLimiter, UserController.signinUser) ORIGINAL ROUTE

router.post('/refactor/signin', signinRateLimiter, UserController.refactorSignInUser) //Refactoring sign route

// router.post('/signout', UserController.signoutUser) ORIGINAL ROUTE
router.post('/refactor/signout', UserController.refactorSignoutUser)

router.post('/change-password', authorizeViaCookie, validate(changePasswordSchema), authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'), changePasswordRateLimiter, UserController.changePassword)
router.get('/login-history', authorizeViaCookie, authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'), UserController.getLoginHistory)
router.get(
    '/notifications',
    authorizeViaCookie,
    UserController.getNotifications
)

export default router