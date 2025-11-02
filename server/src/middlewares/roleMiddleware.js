const roleMiddleware = (requiredRoles) => {
  return (req, res, next) => {
    try {
      
      // Skip role validation in development mode      
      if (process.env.NODE_ENV === "development") {
        console.log("Development mode: Skipping role validation");
        return next();
      }

      if (!req.user || !req.user.role) {
        return res.status(403).json({ error: "Access denied. No role found." });
      }

      if (!requiredRoles.includes(req.user.role)) {
        return res.status(403).json({ error: "Access denied. Insufficient role." });
      }

      next();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error in role verification." });
    }
  };
};

module.exports = { roleMiddleware };