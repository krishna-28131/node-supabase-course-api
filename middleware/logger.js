/**
 * Logger Middleware
 * Logs every request method and path to the console.
 */
const logger = (req, res, next) => {
    console.log(`Request: ${req.method} ${req.path}`);
    next();
};

module.exports = logger;
