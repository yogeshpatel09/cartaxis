import { Router } from 'express';

import verifyToken from '../middleware/auth.middleware.js';
import { getMe, login, logOut, signup } from '../controllers/auth.controller.js';

const router = Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', verifyToken, getMe);
router.post('/logout', logOut);

export default router;