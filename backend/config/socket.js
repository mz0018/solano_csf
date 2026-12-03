import { parse } from 'cookie'
import { Server } from 'socket.io'
import { verifyToken } from '../middleware/authorizeViaCookie.js'

export const initializeSocket = (httpServer, corsOrigins) => {
  const io = new Server(httpServer, {
    cors: {
      origin: corsOrigins,
      credentials: true
    }
  })

  io.use(async (socket, next) => {
    // const token = socket.handshake.auth.token || socket.handshake.headers.cookie ?.split('authToken=')[1] ?.split(';')[0]
    const cookies = parse(socket.handshake.headers.cookie || '')
    const token = socket.handshake.auth.token || cookies.authToken;

    if (!token) {
      return next(new Error('Authentication failed'))
    }

    try {
      const decoded = await verifyToken(token)
      socket.user = decoded
      next()
    } catch (err) {
      next(new Error('Authentication failed'))
    }
  })

  io.on('connection', (socket) => {

    if (socket.user?.officeCode) {
      socket.join(`office:${socket.user.officeCode}`)
    }

    if (socket.user?.id) {
      socket.join(`user:${socket.user.id}`)
      console.log(socket.user.id)
    }

  })

  global.io = io

}

