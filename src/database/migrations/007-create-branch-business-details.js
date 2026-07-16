module.exports = {
    name: "007-create-branch-business-details",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS branch_business_details (
                id CHAR(36) NOT NULL,
                branch_id CHAR(36) NOT NULL,

                legal_business_name VARCHAR(150) NULL,
                tax_vat_number VARCHAR(50) NULL,
                business_registration_number VARCHAR(50) NULL,

                verified_at TIMESTAMP NULL,

                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),

                UNIQUE KEY uk_branch_business_details_branch_id (
                    branch_id
                ),

                KEY idx_branch_business_details_tax_vat_number (
                    tax_vat_number
                ),

                CONSTRAINT fk_branch_business_details_branch
                    FOREIGN KEY (branch_id)
                    REFERENCES branches(id)
                    ON DELETE RESTRICT
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};