module.exports = {
    name: "002-create-users",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id CHAR(36) NOT NULL,

                restaurant_id CHAR(36) NULL,
                branch_id CHAR(36) NULL,

                full_name VARCHAR(120) NOT NULL,
                email VARCHAR(150) NOT NULL,
                phone_number VARCHAR(30) NULL,

                password_hash VARCHAR(255) NOT NULL,

                status ENUM(
                    'pending_verification',
                    'active',
                    'inactive',
                    'suspended'
                ) NOT NULL DEFAULT 'active',

                email_verified_at TIMESTAMP NULL,
                phone_verified_at TIMESTAMP NULL,
                last_login_at TIMESTAMP NULL,
                password_changed_at TIMESTAMP NULL,

                created_by CHAR(36) NULL,

                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,
                deleted_at TIMESTAMP NULL,

                PRIMARY KEY (id),
                UNIQUE KEY uk_users_email (email),

                KEY idx_users_restaurant_id (restaurant_id),
                KEY idx_users_branch_id (branch_id),
                KEY idx_users_status (status),

                CONSTRAINT fk_users_restaurant
                    FOREIGN KEY (restaurant_id)
                    REFERENCES restaurants(id)
                    ON DELETE RESTRICT,

                CONSTRAINT fk_users_created_by
                    FOREIGN KEY (created_by)
                    REFERENCES users(id)
                    ON DELETE SET NULL
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};