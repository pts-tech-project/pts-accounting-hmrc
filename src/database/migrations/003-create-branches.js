module.exports = {
    name: "003-create-branches",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS branches (
                id CHAR(36) NOT NULL,
                restaurant_id CHAR(36) NOT NULL,

                name VARCHAR(150) NOT NULL,
                code VARCHAR(30) NOT NULL,

                is_main_branch BOOLEAN NOT NULL DEFAULT FALSE,

                status ENUM(
                    'active',
                    'inactive'
                ) NOT NULL DEFAULT 'active',

                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),

                UNIQUE KEY uk_branches_restaurant_code (
                    restaurant_id,
                    code
                ),

                KEY idx_branches_restaurant_id (restaurant_id),
                KEY idx_branches_status (status),

                CONSTRAINT fk_branches_restaurant
                    FOREIGN KEY (restaurant_id)
                    REFERENCES restaurants(id)
                    ON DELETE RESTRICT
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};