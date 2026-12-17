import { Router } from "express";
import { createCategory, deleteCategoryController, getCategories, getOneCategories, updateCategoryController } from "../controllers/category.controller.js";
import verifyToken from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = Router();

router.post('/categories', upload.single('image'), verifyToken, createCategory);
router.get('/categories', verifyToken, getCategories);
router.put(
    '/categories/:id',
    verifyToken,
    upload.single('image'),
    updateCategoryController
);

router.delete(
    '/categories/:id',
    verifyToken,
    deleteCategoryController
);

router.get(
    '/categories/:id',
    verifyToken,
    getOneCategories
);

export default router;