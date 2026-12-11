
export const authorizeItrsOnly = (req, res, next) => {

  // Get the IP address of the connected client
  const clientIP = req.socket.remoteAddress || '';

  // Remove the IPv4-mapped IPv6 prefix if present
  const cleanIP = clientIP.replace('::ffff:', '');

  // Get the API key sent by ITRS
  const providedKey = req.get('X-ITRS-Key');

  // Get the expected IP and API key from environment variables
  const allowedIP = process.env.ITRS_IP;
  const secretKey = process.env.ITRS_KEY;

  // Check if the IP address is incorrect
  const isInvalidIP = cleanIP !== allowedIP;

  // Check if the API key is incorrect
  const isInvalidKey = providedKey !== secretKey;

  // Reject the request if either check fails
  if (isInvalidIP || isInvalidKey) {
    return res.status(403).json({ ok: false, message: 'Only ITRS can do this' }) 
  }
  
  // Allow the request to continue
  next();
};
