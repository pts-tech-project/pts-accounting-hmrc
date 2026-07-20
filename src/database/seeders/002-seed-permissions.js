const { randomUUID } = require("crypto");

module.exports = {
    name: "002-seed-permissions",

    run: async (connection) => {

        const permissions = [

            // Restaurants
            { module: "restaurants", action: "create" },
            { module: "restaurants", action: "view" },
            { module: "restaurants", action: "update" },
            { module: "restaurants", action: "deactivate" },
            { module: "restaurants", action: "approve" },

            // Branches
            { module: "branches", action: "create" },
            { module: "branches", action: "view" },
            { module: "branches", action: "update" },
            { module: "branches", action: "deactivate" },

            // Users
            { module: "users", action: "create" },
            { module: "users", action: "view" },
            { module: "users", action: "update" },
            { module: "users", action: "deactivate" },

            // Roles
            { module: "roles", action: "create" },
            { module: "roles", action: "view" },
            { module: "roles", action: "update" },

            // Permissions
            { module: "permissions", action: "view" },
            { module: "permissions", action: "assign" },

            // Inventory
            { module: "inventory", action: "create" },
            { module: "inventory", action: "view" },
            { module: "inventory", action: "update" },
            { module: "inventory", action: "adjust" },

            // Sales
            { module: "sales", action: "create" },
            { module: "sales", action: "view" },
            { module: "sales", action: "refund" }

        ];

        for (const permission of permissions) {

            const permissionKey =
                `${permission.module}.${permission.action}`;

            await connection.execute(
                `
                INSERT INTO permissions (
                    id,
                    permission_key,
                    module,
                    action,
                    description,
                    status
                )
                VALUES (?, ?, ?, ?, ?, 'active')

                ON DUPLICATE KEY UPDATE

                    module = VALUES(module),
                    action = VALUES(action),
                    description = VALUES(description),
                    status = 'active'
                `,
                [
                    randomUUID(),
                    permissionKey,
                    permission.module,
                    permission.action,
                    `${permission.action} ${permission.module}`
                ]
            );

        }

    }
};