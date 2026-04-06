import { User } from '../models/user.model.js';
import { Finance } from '../models/financial.model.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { paginate } from '../utils/paginate.js';

const createRecord = asyncHandler(async (req, res) => {
    const { userId, amount, type, category, date, notes } = req.body;

    if (!amount || !type || !category) {
        throw new ApiError(400, 'Amount, type and category are required');
    }

    const record = await Finance.create({
        userId,
        amount,
        type,
        category,
        date,
        notes,
    });

    return res.status(201).json(new ApiResponse(201, record, 'Record created successfully'));
});

const getRecords = asyncHandler(async (req, res) => {
    const { type, category, startDate, endDate, page, limit } = req.query;

    const user = req.user;

    let filter = {
        isDeleted: false,
    };

    if (user.role === 'viewer') {
        filter.userId = user.id;
    }

    if (user.role === 'analyst') {
        const viewers = await User.find({ role: 'viewer' }).select('_id');
        const viewerIds = viewers.map((v) => v._id);

        filter.userId = { $in: [...viewerIds, user.id] };
    }

    if (user.role === 'admin') {
        const users = await User.find({
            role: { $in: ['analyst', 'viewer'] },
        }).select('_id');

        const userIds = users.map((u) => u._id);

        filter.userId = { $in: userIds };
    }

    if (type) {
        filter.type = type;
    }

    if (category) {
        filter.category = category;
    }

    if (startDate || endDate) {
        filter.date = {};

        if (startDate) {
            filter.date.$gte = new Date(startDate);
        }

        if (endDate) {
            filter.date.$lte = new Date(endDate);
        }
    }

    const result = await paginate(Finance, filter, {
        page,
        limit,
        sort: { date: -1 },
    });

    return res.status(200).json(new ApiResponse(200, result, 'Records fetched successfully'));
});

const updateRecord = asyncHandler(async (req, res) => {
    if (!req.params.id) throw new ApiError(400, 'Record ID is required');
    const record = await Finance.findById(req.params.id);

    if (!record) {
        throw new ApiError(404, 'Record not found');
    }

    Object.assign(record, req.body);

    await record.save();

    return res.status(200).json(new ApiResponse(200, record, 'Record updated successfully'));
});

const deleteRecord = asyncHandler(async (req, res) => {
    if (!req.params.id) throw new ApiError(400, 'Record ID is required');
    const record = await Finance.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true },
    );

    if (!record) {
        throw new ApiError(404, 'Record not found');
    }

    return res.status(200).json(new ApiResponse(200, null, 'Record deleted successfully'));
});

export { createRecord, updateRecord, getRecords, deleteRecord };
