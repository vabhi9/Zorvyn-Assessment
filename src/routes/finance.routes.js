import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { roleMiddleware } from '../middlewares/role.middleware.js';
import { validate } from '../middlewares/validation.middleware.js';
import { validateCreateFinance, validateFinanceQuery } from '../validations/finance.validation.js';
import { createRecord, updateRecord, getRecords, deleteRecord } from '../controllers/finance.controller.js';


const router = Router();
const adminOnly = [authMiddleware, roleMiddleware("admin")];
const allUsers = [ authMiddleware, roleMiddleware("admin", "analyst", "viewer")];
const createValidation = [validateCreateFinance, validate];
const queryValidation = [validateFinanceQuery, validate];
const idValidation = [validate];


router.get("/getRecords", allUsers, queryValidation, getRecords);
router.post("/createRecords", adminOnly, createValidation, createRecord);
router.patch("/updateRecords/:id", adminOnly, idValidation, updateRecord);
router.delete("/deleteRecords/:id", adminOnly, idValidation, deleteRecord);

export default router;
