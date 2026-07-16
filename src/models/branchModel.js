const pool = require("../config/db");

const createBranch = async (branch, db = pool) => {
    const sql = `
        INSERT INTO branches (
            id,
            restaurant_id,
            name,
            code,
            is_main_branch,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    await db.execute(sql, [
        branch.id,
        branch.restaurantId,
        branch.name,
        branch.code,
        branch.isMainBranch,
        branch.status
    ]);

    return branch;
};

module.exports = {
    createBranch
};