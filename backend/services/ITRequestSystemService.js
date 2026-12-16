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
        
        if (data.code.startsWith('IT')) {
            itrsOfficeCode = 'MMO-IT'
        } else if (data.code.startsWith('MM') || data.code.startsWith('DM') || data.code.startsWith('PM')) {
            itrsOfficeCode = 'MMO'
        } else {
            throw new ErrorController('Invalid code prefix', 400)
        }

        const existingCode = await QueueModel.findOne({
            officeCode: itrsOfficeCode,
            code: data.code 
        }).lean()

        if (existingCode) {
            console.log(`Duplicate code: ${data.code}. Skipping save`)
            return null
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

        //save a new ticket using code for reference on CSF database or should i create new Service rather than calling the AdminService generate Ticket?

    }
}

export default new ITRequestSystemService