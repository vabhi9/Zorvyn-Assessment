import { body, query } from 'express-validator';

// ✅ Create Finance Record Validation
const validateCreateFinance = [
    body('amount')
        .isFloat({ gt: 0 })
        .withMessage('Amount must be greater than 0'),

    body('type')
        .isIn(['income', 'expense'])
        .withMessage('Type must be income or expense'),

    body('category').notEmpty().withMessage('Category is required'),

    body('date').optional().isISO8601().withMessage('Invalid date format'),
];

// ✅ Query Validation (filters)
const validateFinanceQuery = [
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1 }),
    query('type').optional().isIn(['income', 'expense']),
    query('category').optional().isString(),
];

export {
    validateCreateFinance,
    validateFinanceQuery,
};
