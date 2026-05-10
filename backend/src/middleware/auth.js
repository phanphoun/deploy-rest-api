import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log('Auth header:', authHeader);
        
        const token = authHeader && authHeader.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ message: 'No authentication token, access denied' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        console.log('Decoded token:', decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error.message);
        return res.status(401).json({ message: 'Token is not valid' });
    }
};

export const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
};

export const sellerMiddleware = (req, res, next) => {
    if (!req.user || (req.user.role !== 'seller' && req.user.role !== 'admin')) {
        return res.status(403).json({ message: 'Access denied. Seller only.' });
    }
    next();
};

export const buyerMiddleware = (req, res, next) => {
    if (!req.user || (req.user.role !== 'buyer' && req.user.role !== 'admin')) {
        return res.status(403).json({ message: 'Access denied. Buyer only.' });
    }
    next();
};
