import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const registerUser = asyncHandler(async (req, res) => {
    const { fullName, email, password, role } = req.body;

    const user = await User.create({
        fullName,
        email,
        password,
        role,
    });

    return res.status(201).json(new ApiResponse(201, user, 'User registered successfully'));
});

const getAllUsers = asyncHandler(async (req, res) => {
    const currentUser = req.user;
    let query = {};

    if (currentUser.role === 'viewer') {
        query._id = currentUser.id;
    }

    if (currentUser.role === 'analyst') {
        query.role = 'viewer';
    }

    if (currentUser.role === 'admin') {
        query.role = { $in: ['analyst', 'viewer'] };
    }
    const users = await User.find(query).select('-password');

    return res
        .status(201)
        .json(new ApiResponse(201, { count: users.length, users }, 'Users fetched successfully'));
});

const updateUserStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) throw new ApiError(400, 'User ID is required');

    if (!['active', 'inactive'].includes(status)) {
        throw new ApiError(400, 'Invalid status');
    }

    const user = await User.findByIdAndUpdate(id, { status }, { new: true }).select('-password');

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return res.status(200).json(new ApiResponse(200, user, 'Status updated successfully'));
});

const updateUserRole = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    if (!id) {
        throw new ApiError(400, 'User ID is required');
    }
    if (!['admin', 'analyst', 'viewer'].includes(role)) {
        throw new ApiError(400, 'Invalid role');
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return res.status(200).json(new ApiResponse(200, user, 'Role updated successfully'));
});

const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw new ApiError(400, 'User ID is required');
    }
    const user = await User.findByIdAndDelete(id);

    if (!user) {
        // return res.status(404).json({ message: 'User not found' });
        throw new ApiError(404, 'User not found');
    }

    return res.status(200).json(new ApiResponse(200, null, 'User deleted successfully'));
});

export { registerUser, getAllUsers, updateUserStatus, updateUserRole, deleteUser };
