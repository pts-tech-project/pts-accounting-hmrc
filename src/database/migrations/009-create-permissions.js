module.exports = {
    name: "009-create-permissions",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS permissions (
                id CHAR(36) NOT NULL,

                permission_key VARCHAR(100) NOT NULL,
                module VARCHAR(100) NOT NULL,
                action VARCHAR(50) NOT NULL,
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

                UNIQUE KEY uk_permissions_key (
                    permission_key
                ),

                KEY idx_permissions_module (
                    module
                ),

                KEY idx_permissions_action (
                    action
                ),

                KEY idx_permissions_status (
                    status
                )
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};