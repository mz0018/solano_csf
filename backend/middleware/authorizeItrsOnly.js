
export const authorizeItrsOnly = (req, res, next) => {

  const clientIP = req.socket.remoteAddress || '';

  const cleanIP = clientIP.replace('::ffff:', '');

  // Get the API key sent by ITRS
  const providedKey = req.get('X-ITRS-Key');

  // Get the expected IP and API key from environment variables
  const allowedIP = process.env.ITRS_IP;
  const secretKey = process.env.ITRS_KEY;

  const isInvalidIP = cleanIP !== allowedIP;

  // Check if the API key is incorrect
  const isInvalidKey = providedKey !== secretKey;

  // Reject the request if either check fails
  if (isInvalidIP || isInvalidKey) {
    return res.status(403).json({ ok: false, message: 'Only ITRS can do this' }) 
  }
  
  next();
};
