import Router from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { roleMiddleware } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { registerUser, getAllUsers, updateUserStatus, updateUserRole, deleteUser } from '../controllers/user.controller.js';
import { validateRegisterUser, validateUpdateRole, validateUpdateStatus, validateDeleteUser } from '../validations/admin.validation.js';

const router = Router();
const adminandanalyst = [authMiddleware, roleMiddleware('admin', 'analyst')];
const adminOnly = [authMiddleware, roleMiddleware('admin')];
const registerValidation = [validateRegisterUser, validate];
const roleValidation = [validateUpdateRole, validate];
const statusValidation = [validateUpdateStatus, validate];
const deleteValidation = [validateDeleteUser, validate];


router.get('/getAllUsers', adminandanalyst, getAllUsers);
router.post('/registerNewUser', adminOnly, registerValidation, registerUser);
router.patch('/updaterole/:id', roleValidation, updateUserRole);
router.patch('/updatestatus/:id', statusValidation, updateUserStatus);
router.delete('/delete/:id', deleteValidation, deleteUser);

export default router;
