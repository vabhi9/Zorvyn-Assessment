import { body, param } from 'express-validator';

// ✅ Register User
export const validateRegisterUser = [
    body('fullName.firstName').notEmpty().withMessage('First name is required'),
    body('fullName.lastName').notEmpty().withMessage('Last name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 chars'),
    body('role')
        .optional()
        .isIn(['admin', 'analyst', 'viewer'])
        .withMessage('Invalid role'),
];

// ✅ Update Role
export const validateUpdateRole = [
    param('id').isMongoId().withMessage('Invalid user ID'),
    body('role')
        .isIn(['admin', 'analyst', 'viewer'])
        .withMessage('Invalid role'),
];

// ✅ Update Status
export const validateUpdateStatus = [
    param('id').isMongoId().withMessage('Invalid user ID'),
    body('status').isIn(['active', 'inactive']).withMessage('Invalid status'),
];

// ✅ Delete User
export const validateDeleteUser = [
    param('id').isMongoId().withMessage('Invalid user ID'),
];
