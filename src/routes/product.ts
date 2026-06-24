import {Router} from "express";
import { errorHandler } from "../error-handler";
import { createProduct, deleteProduct, getProductById, listProducts, searchProducts, updateProduct } from "../controllers/product";
import { authMiddleware } from "../middlewares/auth";
import { adminMiddleware } from "../middlewares/admin";

const productRoutes: Router= Router();

productRoutes.get('/', [authMiddleware, adminMiddleware], errorHandler(listProducts));
productRoutes.get('/search', [authMiddleware], errorHandler(searchProducts));
productRoutes.get('/:id', [authMiddleware, adminMiddleware], errorHandler(getProductById));
productRoutes.post('/', [authMiddleware, adminMiddleware], errorHandler(createProduct));
productRoutes.put('/:id', [authMiddleware, adminMiddleware], errorHandler(updateProduct));
productRoutes.delete('/:id', [authMiddleware, adminMiddleware], errorHandler(deleteProduct));

export default productRoutes;