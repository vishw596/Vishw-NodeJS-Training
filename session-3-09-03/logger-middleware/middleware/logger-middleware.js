const requestLogger = (req, res, next) => {
    const start = Date.now();
    const timestamp = new Date().toISOString();
    res.on("finish", () => {
        const ms = Date.now() - start;
        console.log(
            `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`,
        );
    });
    next();
};

module.exports = requestLogger