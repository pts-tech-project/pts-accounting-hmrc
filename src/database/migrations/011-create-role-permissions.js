module.exports = {
    name: "011-create-role-permissions",

    up: async (connection) => {
        await connection.query(`
            CREATE TABLE IF NOT EXISTS role_permissions (
                role_id CHAR(36) NOT NULL,
                permission_id CHAR(36) NOT NULL,

                assigned_by CHAR(36) NULL,
                assigned_at TIMESTAMP NOT NULL
                    DEFAULT CURRENT_TIMESTAMP,

                PRIMARY KEY (
                    role_id,
                    permission_id
                ),

                KEY idx_role_permissions_permission_id (
                    permission_id
                ),

                KEY idx_role_permissions_assigned_by (
                    assigned_by
                ),

                CONSTRAINT fk_role_permissions_role
                    FOREIGN KEY (role_id)
                    REFERENCES roles(id)
                    ON DELETE CASCADE,

                CONSTRAINT fk_role_permissions_permission
                    FOREIGN KEY (permission_id)
                    REFERENCES permissions(id)
                    ON DELETE CASCADE,

                CONSTRAINT fk_role_permissions_assigned_by
                    FOREIGN KEY (assigned_by)
                    REFERENCES users(id)
                    ON DELETE SET NULL
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci;
        `);
    }
};