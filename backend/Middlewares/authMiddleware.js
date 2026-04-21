const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "No token" });
  }

  //  extract token after "Bearer "
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    console.log("USER:", req.user);
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message); // debug
    res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = { authMiddleware };