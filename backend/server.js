import cors from 'cors'
import express from 'express'
import cookieParser from 'cookie-parser'
import userRoute from './routes/userRoute.js'
import adminRoute from './routes/adminRoute.js'
import queueRoute from './routes/queueRoute.js'
import superAdmin from './routes/superAdminRoute.js'
import psgcRoute from './routes/psgcRoute.js'
import connection from './config/connection.js'
import itrsRoute from './routes/itrsRoute.js'

import { createServer } from 'http'
import { initializeSocket } from './config/socket.js'
import { errorHandler } from './middleware/errorHandler.js'
import { gzipCompression } from './middleware/compression.js'

import requestLogger from './middleware/requestLogger.js'

const app = express()
const httpServer = createServer(app)
const corsOrigins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

initializeSocket(httpServer, corsOrigins)

app.set('trust proxy', true)

app.use(express.json())
app.use(cookieParser())
app.use(requestLogger) 
app.use(gzipCompression)
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: corsOrigins,
    credentials: true
}))

app.use('/api/users', userRoute)
app.use('/api/admin', adminRoute)
app.use('/api/queues', queueRoute)
app.use('/api/superadmin', superAdmin)
app.use('/api/psgc', psgcRoute)
app.use('/api/itrs', itrsRoute)

app.use(errorHandler)


const start_server = async () => {
  try {
    await connection.connect_to_mongo()

    httpServer.on('error', (err) => {
      console.error('HTTP Server Error:', err)
      process.exit(1)
    })

    httpServer.listen(connection.PORT, '0.0.0.0', () => {
      console.log(`Running on PORT ${connection.PORT}`)
    })

  } catch (err) {
    console.error('Server startup failed:', err.message)
    process.exit(1)
  }
}

start_server()

