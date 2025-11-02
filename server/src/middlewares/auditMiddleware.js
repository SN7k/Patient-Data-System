const { createLogger, format, transports } = require("winston");
const path = require("path");

const logger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.File({ filename: path.join(__dirname, "../../logs/audit.log") }),
  ],
});

const auditMiddleware = (req, res, next) => {
  if (["POST", "PUT", "DELETE"].includes(req.method)) {
    const startTime = Date.now();

    res.on("finish", () => {
      const logEntry = {
        timestamp: new Date().toISOString(),
        method: req.method,
        route: req.originalUrl,
        statusCode: res.statusCode,
        responseTimeMs: Date.now() - startTime,
        user: req.user ? req.user.id : "Unauthenticated",
        role: req.user ? req.user.role : "Unknown",
        ip: req.ip || req.connection.remoteAddress || "Unknown",
        userAgent: req.headers["user-agent"] || "Unknown",
        requestBody: req.body,
      };

      logger.info(logEntry);
    });
  }

  next();
};

module.exports = { auditMiddleware };
