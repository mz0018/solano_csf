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

        let itrsOfficeCode
        
        //check what type of code e.g., IT-xxxx-xxxx, MM-xxxx-xxxx, DM-xxxx-xxxx, PM-xxxx-xxxx
        if (data.code.startsWith('IT')) {
            itrsOfficeCode = 'MMO-IT'
        } else if (
            data.code.startsWith('MM') ||
            data.code.startsWith('DM') ||
            data.code.startsWith('PM')
        ) {
            itrsOfficeCode = 'MMO'
        } else {
            throw new ErrorController('Invalid code prefix', 400)
        }
        
        const ticket = await QueueModel.create({
            selectedService: data.requestid,
            selectedChildService: null,
            otherServiceDetail: null,
            officeCode: itrsOfficeCode,
            code: data.code,
            generatedBy: data.userid
        })

        console.log(`[ITRS] Ticket saved: ${ticket._id}`)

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