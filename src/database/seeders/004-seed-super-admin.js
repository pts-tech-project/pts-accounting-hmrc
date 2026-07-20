const { randomUUID } = require("crypto");
const bcrypt = require("bcrypt");

module.exports = {
    name: "004-seed-super-admin",

    run: async (connection) => {
        const fullName = process.env.SUPER_ADMIN_NAME;
        const email = process.env.SUPER_ADMIN_EMAIL;
        const password = process.env.SUPER_ADMIN_PASSWORD;

        if (!fullName || !email || !password) {
            throw new Error(
                "SUPER_ADMIN_NAME, SUPER_ADMIN_EMAIL, and SUPER_ADMIN_PASSWORD are required"
            );
        }

        const normalizedEmail = email.trim().toLowerCase();

        const [existingUsers] = await connection.execute(
            `
                SELECT id
                FROM users
                WHERE email = ?
                LIMIT 1
            `,
            [normalizedEmail]
        );

        let userId;

        if (existingUsers.length > 0) {
            userId = existingUsers[0].id;
        } else {
            userId = randomUUID();

            const passwordHash = await bcrypt.hash(password, 12);

            await connection.execute(
                `
                    INSERT INTO users (
                        id,
                        restaurant_id,
                        branch_id,
                        full_name,
                        email,
                        phone_number,
                        password_hash,
                        status,
                        email_verified_at,
                        phone_verified_at,
                        created_by
                    )
                    VALUES (
                        ?,
                        NULL,
                        NULL,
                        ?,
                        ?,
                        NULL,
                        ?,
                        'active',
                        CURRENT_TIMESTAMP,
                        NULL,
                        NULL
                    )
                `,
                [
                    userId,
                    fullName.trim(),
                    normalizedEmail,
                    passwordHash
                ]
            );
        }

        const [roleRows] = await connection.execute(
            `
                SELECT id
                FROM roles
                WHERE code = 'SUPER_ADMIN'
                  AND status = 'active'
                LIMIT 1
            `
        );

        const superAdminRole = roleRows[0];

        if (!superAdminRole) {
            throw new Error(
                "SUPER_ADMIN role was not found. Run the role seeder first."
            );
        }

        await connection.execute(
            `
                INSERT INTO user_roles (
                    user_id,
                    role_id,
                    assigned_by
                )
                VALUES (?, ?, NULL)
                ON DUPLICATE KEY UPDATE
                    assigned_at = assigned_at
            `,
            [userId, superAdminRole.id]
        );
  
    }
};