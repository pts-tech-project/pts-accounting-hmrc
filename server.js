require("dotenv").config();

const registerProcessErrorHandlers =
    require("./src/utils/processErrorHandlers");

registerProcessErrorHandlers();

const app = require("./src/app");
const pool = require("./src/config/db");
const logger = require("./src/utils/logger");

const PORT = Number(process.env.PORT) || 3000;

const startServer = async () => {
    try {
        const connection = await pool.getConnection();

        logger.info("Database connected successfully");

        connection.release();

        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        logger.error("Unable to start the application", {
            message: error.message,
            stack: error.stack
        });

        process.exit(1);
    }
};

startServer();