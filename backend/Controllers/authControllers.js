// Register
const db = require('../Config/db.js');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');

dotenv.config();

const register = async (req, res) => {
  try {
    const {user_id, name, email, password,role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    
      const getQuery = `SELECT email FROM user WHERE email=?`;
      const [rows] =await  db.execute(getQuery,[email]);
      if (rows.length !== 0) {
          res.status(409).json({ error: "User already exist" });
      }
      const insertQuery = 'INSERT INTO user(user_id, name, email, password,role) VALUES (?,?,?,?,?)';
      await db.execute(insertQuery, [user_id, name, email, hashed,role]);
      res.status(201).json({message:"Account created successfully"})
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const getQuery = `SELECT * FROM user WHERE email = ?`;
        const [rows] = await db.execute(getQuery, [email]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        const user = rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid password" });
        }

        const payload = {
            id: user.user_id,
            role: user.role
        };

        const token = jwt.sign(
            payload,
            process.env.SECRET_KEY,
            { expiresIn: "1d" }
        );

        res.status(200).json({ token });

    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
};

module.exports={register, login}