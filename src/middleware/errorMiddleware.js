const logger = require("../utils/logger");

const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        message: "Resource not found"
    });
};

const errorHandler = (error, req, res, next) => {
    logger.error("Request failed", {
        method: req.method,
        path: req.originalUrl,
        message: error.message,
        stack: error.stack
    });

    let statusCode = error.statusCode || 500;
    let message = error.message || "Internal server error";

    // MySQL duplicate-key protection.
    if (error.code === "ER_DUP_ENTRY") {
        statusCode = 409;
        message = "A record with the same unique value already exists";
    }

    if (
        statusCode === 500 &&
        process.env.NODE_ENV === "production"
    ) {
        message = "Internal server error";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = {
    notFoundHandler,
    errorHandler
};