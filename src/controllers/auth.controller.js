import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { User } from '../models/user.model.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, 'Email and password are required');
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
        throw new ApiError(401, 'Invalid credentials');
    }

    if (user.status === 'inactive') {
        throw new ApiError(403, 'Account is inactive. Please contact admin.');
    }

    if (!(await bcrypt.compare(password, user.password))) {
        throw new ApiError(401, 'Invalid credentials');
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });

    res.cookie('token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
    });

    return res.status(200).json(new ApiResponse(200, null, 'Login successful'));
});

export { loginUser };
