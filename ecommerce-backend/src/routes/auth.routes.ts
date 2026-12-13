import { Router } from 'express';
import {
    signup,
    login,
    getMe,
    logOut
} from '../controllers/auth.controller.js';

import verifyToken from '../middleware/auth.middleware.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', verifyToken, getMe);
router.post('/logout', logOut);

export default router;