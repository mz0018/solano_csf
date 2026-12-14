import express from 'express'
// import Queue from '../models/queue.model'
import { authorizeItrsOnly } from '../middleware/authorizeItrsOnly.js'

const router = express.Router()

router.post('/ticket', authorizeItrsOnly, async (req, next) => {

    try {
        console.log('Query response: ', req.query)
        console.log('Body response:', req.body) // THE DATA IS HERE

        
        
    } catch (err) {
        next(err)
    }
})

export default router