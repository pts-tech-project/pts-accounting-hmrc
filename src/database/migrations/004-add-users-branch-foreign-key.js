module.exports = {
    name: "004-add-users-branch-foreign-key",

    up: async (connection) => {
        await connection.query(`
            ALTER TABLE users
            ADD CONSTRAINT fk_users_branch
                FOREIGN KEY (branch_id)
                REFERENCES branches(id)
                ON DELETE RESTRICT;
        `);
    }
};