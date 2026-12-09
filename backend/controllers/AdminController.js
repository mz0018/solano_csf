import UserService from '../services/UserService.js'
import AdminService from '../services/AdminService.js'

class AdminController {
    async generateTicket(req, res, next) {
        try {
            const ticket = await AdminService.generateTicket(req.user_id, req.body.selectedService, req.body.otherServiceDetail, req.body.selectedChildServices)
            res.status(201).json({ ticket })
        } catch (error) { next(error) }
    }

    async getActiveQueueByDate(req, res, next) {
        try {
            const dateToday = new Date();

            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const status = req.query.status || "";

            const result = await AdminService.getActiveQueueByDateService(
                dateToday,
                req.user,
                page,
                limit,
                status
            );

            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getDetailedFeedback(req, res, next) {
        try {
            const { code } = req.params
            const result = await AdminService.getDetailedFeedbackByCode(code)
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    async getOffices(req, res, next) {
        try {
            const offices = await AdminService.getOffices()
            res.status(200).json(offices)
        } catch (error) {
            next(error)
        }
    }

    async getOfficeFeedbacks(req, res, next) {
        try {
            const { officeCode, month, year, page, limit } = req.query
            const result = await AdminService.getOfficeFeedbacksByDate(officeCode, month, year, page, limit)

            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    async getReportStatistics(req, res, next) {
        try {
            const { officeCode, dateFrom, dateTo } = req.query;
            const result = await AdminService.getReportStatisticsByDate(officeCode, dateFrom, dateTo);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getOfficeService(req, res, next) {
        try {
            const userOfficeCode = req.user.officeCode;
            const result = await AdminService.getOfficeService(userOfficeCode);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    async getRenderedService(req, res, next) {
        try {
            const userOfficeCode = req.user.officeCode
            const page = parseInt(req.query.page) || 1
            const limit = parseInt(req.query.limit) || 10
            const result = await AdminService.getRenderedService(userOfficeCode, req.query.dateFrom, req.query.dateTo, page, limit)
            res.status(200).json(result)
        } catch (error) { next(error) }
    }

    async addNewService(req, res, next) {
        try {
            await AdminService.saveNewService(req.body, req.user)
            res.status(200).json({ success: true, message: 'Service created successfully' })
        } catch (error) { next(error) }
    }

    async updateServiceStatus(req, res, next) {
        try {
            const service = await AdminService.updateServiceStatus(
                req.params.id,
                req.body.serviceStatus,
                req.user
            )
            res.status(200).json({
                success: true,
                message: `Service ${req.body.status === 'active' ? 'activated' : 'deactivated'} successfully`,
                service
            })
        } catch (error) { next(error) }
    }

    async partialUpdateService(req, res, next) {
        try {
            await AdminService.partialUpdateService(req.params.id, req.body, req.user)
            res.status(200).json({ success: true, message: 'Service partially updated successfully' })
        } catch (error) { next(error) }
    }

    async getChildServices(req, res, next) {
        try {
            const userOfficeCode = req.user?.officeCode
            const result = await AdminService.getChildServices(userOfficeCode)
            res.status(200).json(result)
        } catch (error) {
            next(error)
        }
    }

    async monitorUserActivityController(req, res, next) {
        try {
            const { status } = req.body;

            if (status === 'inactive') {
                await UserService.signoutUserService(req);
                res.clearCookie('authToken', { path: '/' });
            }

            return res.status(200).json({ message: "You've been logout!" });

        } catch (error) {
            next(error);
        }
    }
}

export default new AdminController()