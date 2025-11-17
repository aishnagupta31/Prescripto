import jwt from 'jsonwebtoken';

const authUser = (req, res, next) => {
  try {
    const headerAuth = req.headers.authorization;
    const rawToken = headerAuth && headerAuth.split(' ')[1];
    const token = rawToken || req.headers.token;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authorized, token missing' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { id: decoded.id };

    return next();
  } catch (err) {
    console.error('Auth Error:', err);
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

export default authUser;
