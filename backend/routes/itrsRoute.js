import express from 'express'
// import Queue from '../models/queue.model'
import AdminService from '../services/AdminService.js'
import { authorizeItrsOnly } from '../middleware/authorizeItrsOnly.js'

const router = express.Router()

router.post('/ticket', authorizeItrsOnly, async (req, res, next) => {
  try {
    //Get the code
    const { code } = req.body

    if (!code) {
      return res.status(400).json({ ok: false, message: 'Ticket code is required' })
    }
    
    let selectedServiceFromITRS

    //check what type of code e.g., IT-xxxx-xxxx, MM-xxxx-xxxx, DM-xxxx-xxxx, PM-xxxx-xxxx
    if (typeof code === "string" && code.startsWith('IT')) {
      console.log('IT Code')
    }

    if (typeof code === "string" && code.startsWith('MM')) {
      console.log('MM Code')
    }

    if (typeof code === "string" && code.startsWith('DM')) {
      console.log('DM Code')
    }

    if (typeof code === "string" && code.startsWith('PM')) {
      console.log('PM Code')
    }
    

    //save a new ticket using code for reference on CSF database or should i create new Service rather than calling the AdminService generate Ticket?
    


    

    // const baseUrl = process.env.NODE_API_URL?.replace(/\/$/, '')

    // if (!baseUrl) {
    //   return res.status(500).json({
    //     ok: false,
    //     message: 'NODE_API_URL is not configured'
    //   })
    // }

    // return res.status(200).json({
    //   ok: true,
    //   feedbackUrl: `${baseUrl}/create-feedback?code=${encodeURIComponent(code)}`
    // })
  } catch (err) {
    next(err)
  }
})

export default router