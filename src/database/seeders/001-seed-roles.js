const { randomUUID } = require("crypto");

module.exports = {
    name: "001-seed-roles",

    run: async (connection) => {
        const roles = [
            {
                id: randomUUID(),
                name: "Super Administrator",
                code: "SUPER_ADMIN",
                description: "Full system-level access"
            },
            {
                id: randomUUID(),
                name: "Restaurant Administrator",
                code: "RESTAURANT_ADMIN",
                description: "Manages one restaurant"
            },
            {
                id: randomUUID(),
                name: "Branch Manager",
                code: "BRANCH_MANAGER",
                description: "Manages one branch"
            },
            {
                id: randomUUID(),
                name: "Cashier",
                code: "CASHIER",
                description: "Handles sales and payments"
            },
            {
                id: randomUUID(),
                name: "Kitchen Staff",
                code: "KITCHEN_STAFF",
                description: "Handles kitchen orders"
            },
            {
                id: randomUUID(),
                name: "Waiter",
                code: "WAITER",
                description: "Creates and manages customer orders"
            }
        ];

        for (const role of roles) {
            await connection.execute(
                `
                    INSERT INTO roles (
                        id,
                        name,
                        code,
                        description,
                        status
                    )
                    VALUES (?, ?, ?, ?, 'active')
                    ON DUPLICATE KEY UPDATE
                        name = VALUES(name),
                        description = VALUES(description),
                        status = 'active'
                `,
                [
                    role.id,
                    role.name,
                    role.code,
                    role.description
                ]
            );
        }
    }
};