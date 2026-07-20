module.exports = {
    name: "003-seed-role-permissions",

    run: async (connection) => {
        const rolePermissions = {
            SUPER_ADMIN: ["*"],

            RESTAURANT_ADMIN: [
                "restaurants.view",
                "restaurants.update",

                "branches.create",
                "branches.view",
                "branches.update",
                "branches.deactivate",

                "users.create",
                "users.view",
                "users.update",
                "users.deactivate",

                "roles.view",

                "permissions.view",
                "permissions.assign",

                "inventory.create",
                "inventory.view",
                "inventory.update",
                "inventory.adjust",

                "sales.create",
                "sales.view",
                "sales.refund"
            ],

            BRANCH_MANAGER: [
                "branches.view",
                "branches.update",

                "users.view",

                "inventory.create",
                "inventory.view",
                "inventory.update",
                "inventory.adjust",

                "sales.create",
                "sales.view",
                "sales.refund"
            ],

            CASHIER: [
                "sales.create",
                "sales.view",
                "sales.refund"
            ],

            KITCHEN_STAFF: [
                "sales.view"
            ],

            WAITER: [
                "sales.create",
                "sales.view"
            ]
        };

        for (const [roleCode, permissionKeys] of Object.entries(
            rolePermissions
        )) {
            const [roleRows] = await connection.execute(
                `
                    SELECT id
                    FROM roles
                    WHERE code = ?
                      AND status = 'active'
                    LIMIT 1
                `,
                [roleCode]
            );

            const role = roleRows[0];

            if (!role) {
                throw new Error(
                    `Role not found or inactive: ${roleCode}`
                );
            }

            let permissions;

            if (permissionKeys.includes("*")) {
                const [permissionRows] = await connection.execute(`
                    SELECT id, permission_key
                    FROM permissions
                    WHERE status = 'active'
                `);

                permissions = permissionRows;
            } else {
                const placeholders = permissionKeys
                    .map(() => "?")
                    .join(", ");

                const [permissionRows] =
                    await connection.execute(
                        `
                            SELECT id, permission_key
                            FROM permissions
                            WHERE permission_key IN (${placeholders})
                              AND status = 'active'
                        `,
                        permissionKeys
                    );

                permissions = permissionRows;

                const foundKeys = new Set(
                    permissionRows.map(
                        (permission) =>
                            permission.permission_key
                    )
                );

                const missingKeys = permissionKeys.filter(
                    (permissionKey) =>
                        !foundKeys.has(permissionKey)
                );

                if (missingKeys.length > 0) {
                    throw new Error(
                        `Permissions not found for ${roleCode}: ${missingKeys.join(
                            ", "
                        )}`
                    );
                }
            }

            for (const permission of permissions) {
                await connection.execute(
                    `
                        INSERT INTO role_permissions (
                            role_id,
                            permission_id,
                            assigned_by
                        )
                        VALUES (?, ?, NULL)
                        ON DUPLICATE KEY UPDATE
                            assigned_at = assigned_at
                    `,
                    [role.id, permission.id]
                );
            }
        }
    }
};