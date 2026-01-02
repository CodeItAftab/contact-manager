const express = require("express");
const cors = require("cors");
const routes = require("./routes/contact.route");
const dotenv = require("dotenv");
const { connectDB } = require("./utils/db");
dotenv.config();

// Connect to database
connectDB();

const PORT = process.env.PORT || 3000;

const app = express();

// middlewares

app.use(cors());
app.use(express.json());
app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Welcome to Contact Manager API");
});

app.listen(PORT, (error) => {
  console.log(`🚀 Server is running on port ${PORT}`);
  if (error) console.error(`❌ Server error: ${error.message}`);
});
