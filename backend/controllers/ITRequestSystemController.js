import ITRequestSystemService from '../services/ITRequestSystemService.js'

class ITRequestSystemController {

    async saveITRSCodeController(req, res, next) {
        try {
            const result = await ITRequestSystemService.saveITRSCodeService(req.body)
            res.status(200).json(result)
        } catch (error) {
            console.error('ITRS Service error: ', error)
            next(error)
        }
    }
}

export default new ITRequestSystemController()