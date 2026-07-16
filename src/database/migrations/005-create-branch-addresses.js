module.exports = {
    name: "005-create-branch-addresses",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS branch_addresses (
                id CHAR(36) NOT NULL,
                branch_id CHAR(36) NOT NULL,

                address_line1 VARCHAR(150) NOT NULL,
                address_line2 VARCHAR(150) NULL,

                city VARCHAR(100) NOT NULL,
                state VARCHAR(100) NULL,
                postal_code VARCHAR(20) NULL,
                country_code CHAR(2) NOT NULL,

                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),

                UNIQUE KEY uk_branch_addresses_branch_id (
                    branch_id
                ),

                KEY idx_branch_addresses_city (city),
                KEY idx_branch_addresses_country_code (
                    country_code
                ),

                CONSTRAINT fk_branch_addresses_branch
                    FOREIGN KEY (branch_id)
                    REFERENCES branches(id)
                    ON DELETE RESTRICT
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};