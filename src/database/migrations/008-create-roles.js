module.exports = {
    name: "008-create-roles",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS roles (
                id CHAR(36) NOT NULL,

                name VARCHAR(100) NOT NULL,
                code VARCHAR(50) NOT NULL,
                description VARCHAR(255) NULL,

                status ENUM(
                    'active',
                    'inactive'
                ) NOT NULL DEFAULT 'active',

                created_at TIMESTAMP NOT NULL
                    DEFAULT CURRENT_TIMESTAMP,

                updated_at TIMESTAMP NOT NULL
                    DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),

                UNIQUE KEY uk_roles_code (code),

                UNIQUE KEY uk_roles_name (name)

            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};