import QueueModel from '../models/queue.model.js' 
import ErrorController from '../controllers/ErrorController.js'

class ITRequestSystemService {

    async saveITRSCodeService(data) {

        if (!data.code) {
            throw new ErrorController('No code found', 401)
        }

        if (typeof data.code !== 'string') {
            throw new ErrorController('Invalid type of code', 400)
        }
        
        //check what type of code e.g., IT-xxxx-xxxx, MM-xxxx-xxxx, DM-xxxx-xxxx, PM-xxxx-xxxx
        if (data.code.startsWith('IT')) {
            console.log('IT Code')
        }

        if (data.code.startsWith('MM')) {
            console.log('MM Code')
        }

        if (data.code.startsWith('DM')) {
            console.log('DM Code')
        }

        if (data.code.startsWith('PM')) {
            console.log('PM Code')
        }
        
        const ticket = await QueueModel.create({
            selectedService: data.requestid,
            selectedChildService: null,
            otherServiceDetail: null,
            officeCode: data.code,
            generatedBy: data.userid
        })

        return ticket

        //Get the code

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
    }
}

export default new ITRequestSystemService