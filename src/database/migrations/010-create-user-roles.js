module.exports = {
    name: "010-create-user-roles",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS user_roles (
                user_id CHAR(36) NOT NULL,
                role_id CHAR(36) NOT NULL,

                assigned_by CHAR(36) NULL,
                assigned_at TIMESTAMP NOT NULL
                    DEFAULT CURRENT_TIMESTAMP,

                PRIMARY KEY (
                    user_id,
                    role_id
                ),

                KEY idx_user_roles_role_id (
                    role_id
                ),

                KEY idx_user_roles_assigned_by (
                    assigned_by
                ),

                CONSTRAINT fk_user_roles_user
                    FOREIGN KEY (user_id)
                    REFERENCES users(id)
                    ON DELETE CASCADE,

                CONSTRAINT fk_user_roles_role
                    FOREIGN KEY (role_id)
                    REFERENCES roles(id)
                    ON DELETE CASCADE,

                CONSTRAINT fk_user_roles_assigned_by
                    FOREIGN KEY (assigned_by)
                    REFERENCES users(id)
                    ON DELETE SET NULL
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};