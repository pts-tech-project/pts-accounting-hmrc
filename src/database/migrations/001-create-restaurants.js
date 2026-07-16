module.exports = {
    name: "001-create-restaurants",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS restaurants (
                id CHAR(36) NOT NULL,
                name VARCHAR(150) NOT NULL,
                slug VARCHAR(180) NOT NULL,
                status ENUM(
                    'pending_verification',
                    'active',
                    'inactive',
                    'suspended'
                ) NOT NULL DEFAULT 'pending_verification',
                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),
                UNIQUE KEY uk_restaurant_slug (slug)
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};