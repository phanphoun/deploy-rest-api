import express from "express";
import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getSellerProducts
} from "../controller/productController.js";
import { authMiddleware, sellerMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post('/', authMiddleware, sellerMiddleware, createProduct);
router.get('/', getProducts);
router.get('/my-products', authMiddleware, sellerMiddleware, getSellerProducts);
router.get('/:id', getProductById);
router.put('/:id', authMiddleware, sellerMiddleware, updateProduct);
router.delete('/:id', authMiddleware, sellerMiddleware, deleteProduct);

export default router;
