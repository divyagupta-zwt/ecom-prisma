import {Router} from "express";
import { errorHandler } from "../error-handler";
import { authMiddleware } from "../middlewares/auth";
import { addAddress, changeUserRole, deleteAddress, getUserById, listAddress, listUsers, updateUser } from "../controllers/user";
import { adminMiddleware } from "../middlewares/admin";

const userRoutes: Router= Router();

userRoutes.get('/address', [authMiddleware], errorHandler(listAddress));
userRoutes.post('/address', [authMiddleware], errorHandler(addAddress));
userRoutes.put('/', [authMiddleware], errorHandler(updateUser));
userRoutes.delete('/address/:id', [authMiddleware], errorHandler(deleteAddress));
userRoutes.put('/:id/role', [authMiddleware, adminMiddleware], errorHandler(changeUserRole));
userRoutes.get('/', [authMiddleware, adminMiddleware], errorHandler(listUsers));
userRoutes.get('/:id', [authMiddleware, adminMiddleware], errorHandler(getUserById));
// userRoutes.get('/roles', [authMiddleware], errorHandler(distinctRoles));

export default userRoutes;