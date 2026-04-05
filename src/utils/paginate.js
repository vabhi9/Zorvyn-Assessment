const paginate = async (model, filter, { page = 1, limit = 10, sort = {} } = {}) => {
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const [data, totalRecords] = await Promise.all([
        model.find(filter).sort(sort).skip(skip).limit(limitNum),
        model.countDocuments(filter),
    ]);

    return {
        data,
        pagination: {
            totalRecords,
            totalPages: Math.ceil(totalRecords / limitNum),
            currentPage: pageNum,
            limit: limitNum,
        },
    };
};

export { paginate };
