import { getDashboardData } from '../services/dashboard.services.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const getDashboard = asyncHandler(async (req, res) => {
    const data = await getDashboardData(req.user);
    return res.status(200).json(new ApiResponse(200, data, 'Dashboard data fetched successfully'));
});

export { getDashboard };
