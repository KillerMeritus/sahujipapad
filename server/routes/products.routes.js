import express from "express";
import {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
} from "../controllers/product.controllers.js";
import { uploadSingleImage } from "../middleware/upload.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const productsRoutes = express.Router();

productsRoutes.post('/', adminMiddleware, uploadSingleImage, createProduct);
productsRoutes.get('/', getProducts);
productsRoutes.get('/:id', getProduct);
productsRoutes.put('/:id', adminMiddleware, uploadSingleImage, updateProduct);
productsRoutes.patch('/:id', adminMiddleware, uploadSingleImage, updateProduct);

productsRoutes.delete('/:id', adminMiddleware, deleteProduct);

export default productsRoutes;