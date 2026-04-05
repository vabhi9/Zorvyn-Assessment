import mongoose from 'mongoose';
import { Finance } from '../models/financial.model.js';

const getDashboardData = async (user) => {
    const matchStage = { isDeleted: false };

    if (user.role !== 'admin') {
        matchStage.userId = new mongoose.Types.ObjectId(user.id);
    }

    const totals = await Finance.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$type',
                total: { $sum: '$amount' },
            },
        },
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    totals.forEach((t) => {
        if (t._id === 'income') totalIncome = t.total;
        else totalExpense = t.total;
    });

    const balance = totalIncome - totalExpense;

    const categoryStats = await Finance.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$category',
                total: { $sum: '$amount' },
            },
        },
    ]);

    const recentTransactions = await Finance.find(matchStage)
        .sort({ createdAt: -1 })
        .limit(5);

    const monthlyTrends = await Finance.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    type: '$type',
                },
                total: { $sum: '$amount' },
            },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    return {
        totalIncome,
        totalExpense,
        balance,
        categoryStats,
        recentTransactions,
        monthlyTrends,
    };
};

export { getDashboardData };
