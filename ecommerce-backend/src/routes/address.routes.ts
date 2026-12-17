
import { Router } from 'express';

import verifyToken from '../middleware/auth.middleware.js';
import { createAddressController, deleteAddressController, getAddressByIdController, getAddressesController, setDefaultAddressController, updateAddressController } from '../controllers/adress.controllers.js';



const router = Router();

router.post('/addresses', verifyToken, createAddressController);

router.get('/addresses', verifyToken, getAddressesController);

router.get('/addresses/:id', verifyToken, getAddressByIdController);

router.put('/addresses/:id', verifyToken, updateAddressController);

router.delete('/addresses/:id', verifyToken, deleteAddressController);

router.patch('/addresses/:id/default', verifyToken, setDefaultAddressController);

export default router;
