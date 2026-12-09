import express from 'express'
import AdminController from '../controllers/AdminController.js'
// import { validate } from '../middleware/validate.js'
// import { cacheHeaders } from '../middleware/cacheHeaders.js'
import { authorizeViaCookie } from '../middleware/authorizeViaCookie.js'
import { authorizeViaRole } from '../middleware/authorizeViaRole.js'
import { updateServicePartialLimiter } from '../middleware/updateServicePartialLimiter.js'
import { updateServiceStatusLimiter } from '../middleware/updateServiceStatusLimiter.js'
import { addNewServiceLimiter } from '../middleware/addNewServiceLimiter.js'

const router = express.Router()

router.post(
    '/generate-ticket',
    authorizeViaCookie,
    authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'),
    AdminController.generateTicket
)

router.get(
    '/active-queue',
    authorizeViaCookie,
    authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'),
    AdminController.getActiveQueueByDate
)

router.get(
    '/feedback/:code',
    authorizeViaCookie,
    authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'),
    AdminController.getDetailedFeedback
)

router.get(
    '/offices',
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'super_admin'),
    AdminController.getOffices
)

router.get(
    '/office-feedbacks',
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'super_admin'),
    AdminController.getOfficeFeedbacks
)

router.get(
    '/report-statistics',
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'super_admin', 'office_admin', 'head_office_admin'),
    AdminController.getReportStatistics
)

router.get(
    '/services',
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'office_admin', 'head_office_admin'),
    AdminController.getOfficeService
)

router.get(
    '/rendered/service',
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'head_office_admin'),
    AdminController.getRenderedService
)

router.post(
    '/services',
    addNewServiceLimiter,
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'head_office_admin'),
    AdminController.addNewService
)

router.post(
    '/status',
    authorizeViaCookie,
    authorizeViaRole('super_admin', 'office_admin', 'hr_admin', 'head_office_admin'),
    AdminController.monitorUserActivityController
)

router.get(
    '/child-services',
    authorizeViaCookie,
    authorizeViaRole('office_admin', 'hr_admin', 'super_admin', 'head_office_admin'),
    AdminController.getChildServices
)

router.patch(
    '/services/update/:id',
    updateServicePartialLimiter,
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'head_office_admin'),
    AdminController.partialUpdateService
)

router.patch(
    '/services/:id/status',
    updateServiceStatusLimiter,
    authorizeViaCookie,
    authorizeViaRole('hr_admin', 'head_office_admin'),
    AdminController.updateServiceStatus
)

export default router