const pool = require("../config/db");

const findUserByEmail = async (email, db = pool) => {
    const [rows] = await db.execute(
        `
            SELECT
                id,
                restaurant_id,
                branch_id,
                full_name,
                email,
                password_hash,
                status,
                email_verified_at,
                last_login_at
            FROM users
            WHERE email = ?
              AND deleted_at IS NULL
            LIMIT 1
        `,
        [email]
    );

    return rows[0] || null;
};

const findRolesByUserId = async (userId, db = pool) => {
    const [rows] = await db.execute(
        `
            SELECT
                r.id,
                r.name,
                r.code
            FROM user_roles ur
            INNER JOIN roles r
                ON r.id = ur.role_id
            WHERE ur.user_id = ?
              AND r.status = 'active'
            ORDER BY r.name
        `,
        [userId]
    );

    return rows;
};

const findPermissionsByUserId = async (userId, db = pool) => {
    const [rows] = await db.execute(
        `
            SELECT DISTINCT
                p.permission_key
            FROM user_roles ur
            INNER JOIN roles r
                ON r.id = ur.role_id
            INNER JOIN role_permissions rp
                ON rp.role_id = r.id
            INNER JOIN permissions p
                ON p.id = rp.permission_id
            WHERE ur.user_id = ?
              AND r.status = 'active'
              AND p.status = 'active'
            ORDER BY p.permission_key
        `,
        [userId]
    );

    return rows.map((row) => row.permission_key);
};

const updateLastLogin = async (userId, db = pool) => {
    await db.execute(
        `
            UPDATE users
            SET last_login_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `,
        [userId]
    );
};

module.exports = {
    findUserByEmail,
    findRolesByUserId,
    findPermissionsByUserId,
    updateLastLogin
};