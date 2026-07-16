const logger = require("./logger");

const registerProcessErrorHandlers = () => {
    process.on("uncaughtException", (error) => {
        logger.error("Uncaught exception", {
            message: error.message,
            stack: error.stack
        });

        process.exit(1);
    });

    process.on("unhandledRejection", (reason) => {
        if (reason instanceof Error) {
            logger.error("Unhandled promise rejection", {
                message: reason.message,
                stack: reason.stack
            });
        } else {
            logger.error("Unhandled promise rejection", {
                reason
            });
        }

        process.exit(1);
    });
};

module.exports = registerProcessErrorHandlers;