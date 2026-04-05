import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    // console.log('AUTH HEADER Key:', req.headers.key);
    // const authHeader = req.headers.authorization;
    const token = req.cookies.token;

    console.log('User', req.user);

    // console.log('authHeader', authHeader);
    console.log('Cookies:', req.cookies);
    console?.log('Headers:', req?.headers?.authorization);

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

export { authMiddleware };
