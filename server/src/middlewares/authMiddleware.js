const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  
  // Skip token validation in development mode
  if (process.env.NODE_ENV === "development") {
    console.log("Development mode: Skipping token validation for", req.path);
    return next(); // Skip token validation in development
  }
  
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded;

      next();
    } catch (err) {
      console.error(err);
      res.status(401).json({ error: "Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ error: "Not authorized, no token provided" });
  }
};

module.exports = { protect };