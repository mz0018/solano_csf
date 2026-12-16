import express from 'express'
import ITRequestSystemController from '../controllers/ITRequestSystemController.js'
import { authorizeItrsOnly } from '../middleware/authorizeItrsOnly.js'

const router = express.Router()

router.post('/ticket', authorizeItrsOnly, ITRequestSystemController.saveITRSCodeController)

export default router