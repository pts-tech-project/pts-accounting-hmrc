module.exports = {
    name: "006-create-branch-contacts",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS branch_contacts (
                id CHAR(36) NOT NULL,
                branch_id CHAR(36) NOT NULL,

                contact_name VARCHAR(100) NOT NULL,
                email VARCHAR(150) NOT NULL,
                phone_number VARCHAR(30) NULL,

                email_verified BOOLEAN NOT NULL DEFAULT FALSE,
                phone_verified BOOLEAN NOT NULL DEFAULT FALSE,

                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP,

                PRIMARY KEY (id),

                UNIQUE KEY uk_branch_contacts_branch_email (
                    branch_id,
                    email
                ),

                KEY idx_branch_contacts_branch_id (branch_id),
                KEY idx_branch_contacts_email (email),

                CONSTRAINT fk_branch_contacts_branch
                    FOREIGN KEY (branch_id)
                    REFERENCES branches(id)
                    ON DELETE RESTRICT
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};