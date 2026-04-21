const express = require("express");
const cors = require("cors");
const db = require("./Config/db");
const dotenv = require("dotenv");

const { authRouter } = require('./Routers/authRouters.js');
const { homeRouter } = require('./Routers/homeRouter.js');

dotenv.config();

const app = express();
const PORT = process.env.PORT;
app.use(cors());
app.use(express.json());

app.use('/auth', authRouter);
app.use('/api',homeRouter)

const serverConnect = async () => {
  try {
    const [rows] = await db.query("SELECT 1");

    if (rows) {
      console.log("Connected to the database successfully!");
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Error connecting to the database:", error);
  }
};

serverConnect();