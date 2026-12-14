import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 5001
const isProduction = process.env.NODE_ENV === 'production'

export const csfDB = mongoose.createConnection(process.env.MONGO_URI)
export const itrsDB = isProduction ? mongoose.createConnection(process.env.ITRS_MONGO_URI) : null

const connect_to_mongo = async () => {
    await csfDB.asPromise()
    console.log('CSF MongoDB connected')

    if (itrsDB) {
        await itrsDB.asPromise()
        console.log('ITRS MongoDB connected')
    } else {
        console.log('ITRS MongoDb skipped (development mode)')
    }
}

export default { connect_to_mongo, PORT }
