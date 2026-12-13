import jwt from 'jsonwebtoken'
import 'dotenv/config'

const verifyToken = (req, res, next) => {
    try {
        const cookie = req.cookies.token;
        if (!cookie) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: Token missing'
            })
        }
        const decode = jwt.verify(cookie, process.env.JWT_SECRET)
        req.user = decode;
        console.log(decode)
        next();
    } catch (error) {
        console.error('JWT Error:', error);

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
}

export default verifyToken;