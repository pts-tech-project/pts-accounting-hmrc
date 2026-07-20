const fs = require("fs");
const path = require("path");

const pool = require("../config/db");

const seedersDirectory = path.join(__dirname, "seeders");

const createSeedersTable = async (connection) => {
    await connection.query(`
        CREATE TABLE IF NOT EXISTS schema_seeders (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT,
            seeder_name VARCHAR(255) NOT NULL,
            executed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

            PRIMARY KEY (id),
            UNIQUE KEY uk_schema_seeders_name (seeder_name)
        ) ENGINE=InnoDB
          DEFAULT CHARSET=utf8mb4
          COLLATE=utf8mb4_unicode_ci;
    `);
};

const getCompletedSeeders = async (connection) => {
    const [rows] = await connection.query(`
        SELECT seeder_name
        FROM schema_seeders
    `);

    return new Set(
        rows.map((row) => row.seeder_name)
    );
};

const getSeederFiles = () => {
    return fs
        .readdirSync(seedersDirectory)
        .filter((file) => file.endsWith(".js"))
        .sort();
};

const runSeeders = async () => {
    const connection = await pool.getConnection();

    try {
        console.log("Starting database seeders...");

        await createSeedersTable(connection);

        const completedSeeders =
            await getCompletedSeeders(connection);

        const seederFiles = getSeederFiles();

        for (const file of seederFiles) {
            const seederPath = path.join(
                seedersDirectory,
                file
            );

            const seeder = require(seederPath);

            if (!seeder.name || typeof seeder.run !== "function") {
                throw new Error(
                    `Invalid seeder file: ${file}`
                );
            }

            if (completedSeeders.has(seeder.name)) {
                console.log(`Skipped: ${seeder.name}`);
                continue;
            }

            console.log(`Running: ${seeder.name}`);

            await connection.beginTransaction();

            try {
                await seeder.run(connection);

                await connection.query(
                    `
                        INSERT INTO schema_seeders (
                            seeder_name
                        )
                        VALUES (?)
                    `,
                    [seeder.name]
                );

                await connection.commit();

                console.log(`Completed: ${seeder.name}`);
            } catch (error) {
                await connection.rollback();
                throw error;
            }
        }

        console.log("All seeders completed successfully.");
    } catch (error) {
        console.error("Seeder failed:", error);
        process.exitCode = 1;
    } finally {
        connection.release();
        await pool.end();
    }
};

runSeeders();