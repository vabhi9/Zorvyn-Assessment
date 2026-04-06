import Router from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { roleMiddleware } from '../middlewares/role.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import { registerUser, getAllUsers, updateUserStatus, updateUserRole, deleteUser } from '../controllers/user.controller.js';
import { validateRegisterUser, validateUpdateRole, validateUpdateStatus, validateDeleteUser } from '../validations/admin.validation.js';

const router = Router();
const adminandAnalyst = [authMiddleware, roleMiddleware('admin', 'analyst')];
const adminOnly = [authMiddleware, roleMiddleware('admin')];
const registerValidation = [validateRegisterUser, validate];
const roleValidation = [validateUpdateRole, validate];
const statusValidation = [validateUpdateStatus, validate];
const deleteValidation = [validateDeleteUser, validate];


router.get('/getAllUsers', adminandAnalyst, getAllUsers);
router.post('/registerNewUser', adminOnly, registerValidation, registerUser);
router.patch('/updaterole/:id', adminOnly, roleValidation, updateUserRole);
router.patch('/updatestatus/:id', adminOnly, statusValidation, updateUserStatus);
router.delete('/delete/:id', adminOnly, deleteValidation, deleteUser);

export default router;
