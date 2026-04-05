import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

const validate = (req, _, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        throw new ApiError(400, errors.array()[0].msg);
    }

    next();
};

export { validate };
