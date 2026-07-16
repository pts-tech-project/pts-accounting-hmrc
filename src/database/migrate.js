const fs = require("fs");
const path = require("path");

const pool = require("../config/db");

const migrationsDirectory = path.join(__dirname, "migrations");

const createMigrationsTable = async (connection) => {
    await connection.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT,
            migration_name VARCHAR(255) NOT NULL,
            executed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

            PRIMARY KEY (id),
            UNIQUE KEY uk_schema_migrations_name (migration_name)
        ) ENGINE=InnoDB
          DEFAULT CHARSET=utf8mb4
          COLLATE=utf8mb4_unicode_ci;
    `);
};

const getCompletedMigrations = async (connection) => {
    const [rows] = await connection.query(`
        SELECT migration_name
        FROM schema_migrations
    `);

    return new Set(
        rows.map((row) => row.migration_name)
    );
};

const getMigrationFiles = () => {
    return fs
        .readdirSync(migrationsDirectory)
        .filter((file) => file.endsWith(".js"))
        .sort();
};

const runMigrations = async () => {
    const connection = await pool.getConnection();

    try {
        console.log("Starting database migrations...");

        await createMigrationsTable(connection);

        const completedMigrations =
            await getCompletedMigrations(connection);

        const migrationFiles = getMigrationFiles();

        for (const file of migrationFiles) {
            const migrationPath = path.join(
                migrationsDirectory,
                file
            );

            const migration = require(migrationPath);

            if (!migration.name || typeof migration.up !== "function") {
                throw new Error(
                    `Invalid migration file: ${file}`
                );
            }

            if (completedMigrations.has(migration.name)) {
                console.log(`Skipped: ${migration.name}`);
                continue;
            }

            console.log(`Running: ${migration.name}`);

            await migration.up(connection);

            await connection.query(
                `
                    INSERT INTO schema_migrations (
                        migration_name
                    )
                    VALUES (?)
                `,
                [migration.name]
            );

            console.log(`Completed: ${migration.name}`);
        }

        console.log("All migrations completed successfully.");
    } catch (error) {
        console.error("Migration failed:", error);
        process.exitCode = 1;
    } finally {
        connection.release();
        await pool.end();
    }
};

runMigrations();