import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 5001

export const csfDB = mongoose.createConnection(process.env.MONGO_URI)
export const itrsDB = mongoose.createConnection(process.env.ITRS_MONGO_URI)

const connect_to_mongo = async () => {
    await Promise.all([
        csfDB.asPromise(),
        itrsDB.asPromise()
    ])

    console.log('CSF MongoDB connected')
    console.log('ITRS MongoDB connected')
}

export default { connect_to_mongo, PORT }
