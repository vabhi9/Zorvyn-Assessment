import mongoose from 'mongoose';
import { Finance } from '../models/financial.model.js';

const getDashboardData = async (user) => {
    const matchStage = { isDeleted: false };

    // 🔐 RBAC: viewer → own data | admin → all data
    if (user.role !== 'admin') {
        matchStage.userId = new mongoose.Types.ObjectId(user.id);
    }

    // 🔹 1. TOTALS (income, expense, balance)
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

    // 🔹 2. CATEGORY-WISE TOTALS
    const categoryStats = await Finance.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$category',
                total: { $sum: '$amount' },
            },
        },
    ]);

    // 🔹 3. RECENT ACTIVITY
    const recentTransactions = await Finance.find(matchStage)
        .sort({ createdAt: -1 })
        .limit(5);

    // 🔹 4. MONTHLY TRENDS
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
