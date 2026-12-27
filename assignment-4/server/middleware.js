const jwt = require("jsonwebtoken");

function logger(req, res, next) {
  const start = Date.now();
  res.on("finish", function () {
    console.log(req.method + " " + req.originalUrl + " " + res.statusCode + " " + (Date.now() - start) + "ms");
  });
  next();
}

function requireLogin(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Please log in first" });
  }
  const token = header.slice(7);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ error: "Your login is not valid, please log in again" });
  }
}

module.exports = { logger, requireLogin };
